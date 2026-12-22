"use client";

import { motion } from "framer-motion";
import { Check, Copy, Gift, MapPin, Wallet } from "lucide-react";
import { useState } from "react";

import { SectionHeading } from "@/components/SectionHeading";
import { useCopy } from "@/hooks/useCopy";
import { bankAccounts, eWallets, giftAddress } from "@/lib/config";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import type { BankAccount, EWallet } from "@/lib/types";

/**
 * Digital gift / angpao section.
 * Bank accounts, e-wallets (each with one-click copy) and a physical gift
 * delivery address.
 */
export function GiftSection() {
  const hasBank = bankAccounts.length > 0;
  const hasWallet = eWallets.length > 0;
  const hasAddress = Boolean(giftAddress.address);
  if (!hasBank && !hasWallet && !hasAddress) return null;

  return (
    <section id="hadiah" className="section">
      <SectionHeading
        eyebrow="Wedding Gift"
        title="Angpao Digital"
        subtitle="Doa restu Anda merupakan hadiah terindah bagi kami. Namun jika ingin memberi tanda kasih, Anda dapat mengirimkannya melalui:"
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        className="mt-14 space-y-10"
      >
        {/* Bank accounts */}
        <div hidden={!hasBank}>
          <motion.h3
            variants={fadeUp}
            className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-charcoal/60"
          >
            <Wallet className="h-4 w-4 text-gold-dark" aria-hidden />
            Transfer Bank
          </motion.h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {bankAccounts.map((account) => (
              <BankCard key={account.id} account={account} />
            ))}
          </div>
        </div>

        {/* E-wallets */}
        <div hidden={!hasWallet}>
          <motion.h3
            variants={fadeUp}
            className="mb-5 flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-charcoal/60"
          >
            <Wallet className="h-4 w-4 text-gold-dark" aria-hidden />
            E-Wallet
          </motion.h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {eWallets.map((wallet) => (
              <EWalletCard key={wallet.id} wallet={wallet} />
            ))}
          </div>
        </div>

        {/* Physical gift address */}
        <motion.div variants={fadeUp} className="card" hidden={!hasAddress}>
          <h3 className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest text-charcoal/60">
            <Gift className="h-4 w-4 text-gold-dark" aria-hidden />
            Kirim Hadiah
          </h3>
          <p className="mt-4 font-medium text-forest">{giftAddress.recipient}</p>
          <p className="mt-1 flex gap-2 text-sm leading-relaxed text-charcoal/70">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" aria-hidden />
            {giftAddress.address}
          </p>
          <CopyButton
            value={giftAddress.address}
            label="Salin Alamat"
            successMessage="Alamat berhasil disalin!"
            className="btn-outline mt-5 py-2.5 text-xs"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Cards                                                                      */
/* -------------------------------------------------------------------------- */

function BankCard({ account }: { account: BankAccount }) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-gold/25 bg-gradient-to-br from-forest to-forest-dark p-6 text-cream shadow-lg">
      <p className="text-xs uppercase tracking-ultra-wide text-gold-light">
        {account.bank}
      </p>
      <p className="mt-4 font-serif text-2xl tracking-wider">
        {formatAccountNumber(account.accountNumber)}
      </p>
      <p className="mt-1 text-xs text-cream/70">a.n. {account.accountName}</p>

      <CopyButton
        value={account.accountNumber}
        label="Salin Nomor"
        className="mt-5 bg-gold text-forest-dark hover:bg-gold-light"
      />
    </article>
  );
}

function EWalletCard({ wallet }: { wallet: EWallet }) {
  return (
    <article className="rounded-2xl border border-forest/10 bg-white/80 p-6 shadow-sm backdrop-blur">
      <p className="text-xs uppercase tracking-ultra-wide text-gold-dark">
        {wallet.provider}
      </p>
      <p className="mt-4 font-serif text-2xl tracking-wider text-forest">
        {wallet.number}
      </p>
      <p className="mt-1 text-xs text-charcoal/60">a.n. {wallet.accountName}</p>

      <CopyButton
        value={wallet.number.replace(/[^0-9]/g, "")}
        label="Salin Nomor"
        className="btn-outline mt-5 py-2.5 text-xs"
      />
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*  Copy button                                                                */
/* -------------------------------------------------------------------------- */

function CopyButton({
  value,
  label,
  className,
  successMessage = "Nomor rekening berhasil disalin!",
}: {
  value: string;
  label: string;
  className?: string;
  successMessage?: string;
}) {
  const copy = useCopy();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copy(value, successMessage);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`btn px-5 py-2.5 text-xs ${className ?? ""}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" aria-hidden />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden />
      )}
      {copied ? "Tersalin" : label}
    </button>
  );
}

/** Groups digits in fours for readability, e.g. "1234 5678 90". */
function formatAccountNumber(value: string): string {
  return value.replace(/(.{4})/g, "$1 ").trim();
}
