-- ===========================================================================
--  Digital Wedding Invitation — production schema
-- ===========================================================================
--  Tiga tabel:
--    guests  -> daftar tamu yang DIUNDANG (kamu yang mengisi, bukan tamu)
--    rsvp    -> konfirmasi kehadiran (PRIVAT, tidak bisa dibaca tamu)
--    wishes  -> buku tamu publik (name + ucapan)
--
--  Pola keamanan:
--    * RLS aktif di ketiga tabel.
--    * Tamu (role `anon`) TIDAK punya akses langsung ke `guests`/`rsvp`.
--    * Semua interaksi tamu lewat 3 fungsi SECURITY DEFINER di bagian 6.
--    * `wishes` boleh dibaca tamu, tapi hanya yang `is_hidden = false`.
--    * UPDATE/DELETE tidak punya policy sama sekali => ditolak RLS.
--
--  Jalankan di Supabase SQL Editor, atau `supabase db push`.
-- ===========================================================================

create extension if not exists "uuid-ossp";

-- ---------------------------------------------------------------------------
-- 1. guests — daftar tamu yang diundang
-- ---------------------------------------------------------------------------
create table if not exists public.guests (
  id          uuid primary key default uuid_generate_v4(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(btrim(name)) between 1 and 80),
  -- Kode unik untuk link personal: https://domain.com/?g=<slug>
  -- Terisi otomatis kalau kamu INSERT hanya dengan `name`.
  slug        text not null unique
              default substr(replace(gen_random_uuid()::text, '-', ''), 1, 8),
  category    text,                                    -- 'keluarga' | 'teman' | 'kantor' | ...
  side        text check (side in ('pria', 'wanita')), -- tamu dari pihak mana
  phone       text,                                    -- untuk kirim link via WhatsApp
  max_pax     int  not null default 2 check (max_pax between 0 and 20),
  opened_at   timestamptz,                             -- kapan link pertama dibuka
  rsvp_status text check (rsvp_status in ('hadir', 'tidak_hadir')),
  rsvp_pax    int,
  rsvp_at     timestamptz
);

comment on table  public.guests      is 'Daftar tamu yang diundang beserta status link & RSVP.';
comment on column public.guests.slug is 'Kode unik untuk link personal: /?g=<slug>';

-- ---------------------------------------------------------------------------
-- 2. rsvp — konfirmasi kehadiran (privat)
-- ---------------------------------------------------------------------------
create table if not exists public.rsvp (
  id          uuid primary key default uuid_generate_v4(),
  created_at  timestamptz not null default now(),
  guest_id    uuid references public.guests(id) on delete set null,
  guest_name  text not null,
  status      text not null check (status in ('hadir', 'tidak_hadir')),
  guest_count int  not null default 1 check (guest_count between 0 and 20)
);

-- ---------------------------------------------------------------------------
-- 3. wishes — buku tamu publik
-- ---------------------------------------------------------------------------
create table if not exists public.wishes (
  id         uuid primary key default uuid_generate_v4(),
  created_at timestamptz not null default now(),
  guest_id   uuid references public.guests(id) on delete set null,
  guest_name text not null check (char_length(btrim(guest_name)) between 1 and 80),
  message    text not null check (char_length(btrim(message)) between 1 and 500),
  -- Set true lewat dashboard kalau ada ucapan spam / tidak pantas.
  is_hidden  boolean not null default false
);

create index if not exists wishes_created_at_idx on public.wishes (created_at desc);

-- ---------------------------------------------------------------------------
-- 4. View ringkasan — HANYA untuk kamu (dibaca dari dashboard / SQL editor)
-- ---------------------------------------------------------------------------
create or replace view public.rsvp_summary as
select
  count(*) filter (where status = 'hadir')                      as total_konfirmasi_hadir,
  coalesce(sum(guest_count) filter (where status = 'hadir'), 0) as total_orang,
  count(*) filter (where status = 'tidak_hadir')                as total_tidak_hadir,
  count(*)                                                      as total_respons
from public.rsvp;

create or replace view public.guest_summary as
select
  g.name,
  g.slug,
  g.category,
  g.side,
  g.max_pax,
  (g.opened_at is not null) as sudah_dibuka,
  coalesce(g.rsvp_status, 'belum') as rsvp_status,
  g.rsvp_pax,
  g.rsvp_at
from public.guests g
order by g.name;

-- Jangan sampai anon bisa membaca rekap tamu.
revoke all on public.rsvp_summary  from anon, authenticated;
revoke all on public.guest_summary from anon, authenticated;

-- ---------------------------------------------------------------------------
-- 5. Row Level Security
-- ---------------------------------------------------------------------------
alter table public.guests enable row level security;
alter table public.rsvp   enable row level security;
alter table public.wishes enable row level security;

-- guests : sengaja TANPA policy -> anon tidak bisa baca/tulis sama sekali
-- rsvp   : sengaja TANPA policy -> data kehadiran tetap privat
-- wishes : satu-satunya tabel yang bisa dibaca tamu

drop policy if exists "public can read wishes"      on public.wishes;
drop policy if exists "public can insert wishes"    on public.wishes;
drop policy if exists "public can read rsvp"        on public.rsvp;
drop policy if exists "public can insert rsvp"      on public.rsvp;
drop policy if exists "public can read guests"      on public.guests;
drop policy if exists "public can insert guests"    on public.guests;

create policy "public can read wishes"
  on public.wishes for select
  to anon, authenticated
  using (is_hidden = false);

-- ---------------------------------------------------------------------------
-- 6. RPC — satu-satunya pintu masuk untuk tamu
-- ---------------------------------------------------------------------------

-- 6a. Ambil nama + kuota orang berdasarkan slug (untuk halaman cover).
create or replace function public.get_guest(p_slug text)
returns table (id uuid, name text, max_pax int)
language sql
security definer
set search_path = public
as $$
  select g.id, g.name, g.max_pax
  from public.guests g
  where g.slug = btrim(p_slug)
  limit 1;
$$;

-- 6b. Tandai bahwa link sudah dibuka (hanya mengisi kalau masih kosong).
create or replace function public.mark_guest_opened(p_slug text)
returns void
language sql
security definer
set search_path = public
as $$
  update public.guests
     set opened_at = now()
   where slug = btrim(p_slug)
     and opened_at is null;
$$;

-- 6c. Simpan RSVP + ucapan dalam satu transaksi.
--     Idempoten: satu tamu terdaftar hanya punya SATU baris di `rsvp`,
--     jadi headcount tidak ter-hitung dua kali kalau tamu submit berkali-kali.
--     Mengembalikan baris `wishes` yang dibuat supaya UI bisa langsung
--     menampilkannya tanpa refetch.
create or replace function public.submit_rsvp(
  p_slug        text,
  p_guest_name  text,
  p_status      text,
  p_guest_count int,
  p_message     text
)
returns public.wishes
language plpgsql
security definer
set search_path = public
as $$
declare
  v_guest_id uuid;
  v_pax      int;
  v_wish     public.wishes;
begin
  if p_guest_name is null or char_length(btrim(p_guest_name)) = 0 then
    raise exception 'Nama tamu wajib diisi';
  end if;
  if p_status not in ('hadir', 'tidak_hadir') then
    raise exception 'Status kehadiran tidak valid';
  end if;
  if p_message is null or char_length(btrim(p_message)) = 0 then
    raise exception 'Ucapan wajib diisi';
  end if;

  -- Cocokkan slug ke daftar tamu (kalau link-nya personal).
  if p_slug is not null and char_length(btrim(p_slug)) > 0 then
    select g.id into v_guest_id from public.guests g where g.slug = btrim(p_slug);
  end if;

  v_pax := case
             when p_status = 'hadir'
               then greatest(least(coalesce(p_guest_count, 1), 20), 1)
             else 0
           end;

  -- RSVP idempoten per tamu terdaftar.
  if v_guest_id is not null then
    delete from public.rsvp where guest_id = v_guest_id;
  end if;

  insert into public.rsvp (guest_id, guest_name, status, guest_count)
  values (v_guest_id, btrim(p_guest_name), p_status, v_pax);

  -- Update status di daftar tamu supaya rekap akurat.
  if v_guest_id is not null then
    update public.guests
       set rsvp_status = p_status,
           rsvp_pax    = v_pax,
           rsvp_at     = now()
     where id = v_guest_id;
  end if;

  insert into public.wishes (guest_id, guest_name, message)
  values (v_guest_id, btrim(p_guest_name), left(btrim(p_message), 500))
  returning * into v_wish;

  return v_wish;
end;
$$;

-- ---------------------------------------------------------------------------
-- 7. Izin eksekusi
-- ---------------------------------------------------------------------------
grant execute on function public.get_guest(text)                      to anon, authenticated;
grant execute on function public.mark_guest_opened(text)              to anon, authenticated;
grant execute on function public.submit_rsvp(text, text, text, int, text) to anon, authenticated;
