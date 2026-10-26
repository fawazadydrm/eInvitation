import { Suspense } from "react";

import { Invitation } from "@/components/Invitation";

/**
 * The whole invitation is a client-side, single-page experience (cover lock
 * screen + scrolling sections). It reads `?to=` via `useSearchParams`, which
 * requires a Suspense boundary for static rendering, hence the wrapper.
 */
export default function HomePage() {
  return (
    <Suspense fallback={<SplashFallback />}>
      <Invitation />
    </Suspense>
  );
}

/** Plain cream screen shown for the brief moment before hydration. */
function SplashFallback() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-forest">
      <p className="font-serif text-2xl tracking-widest text-cream/80">
        Memuat undangan…
      </p>
    </main>
  );
}
