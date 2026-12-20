import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[var(--navy)] px-6 text-center text-white">
      <div>
        <p className="text-sm font-semibold text-[#b9d7cf]">Page not found</p>
        <h1 className="mt-4 text-6xl font-bold tracking-[-0.06em]">404</h1>
        <p className="mx-auto mt-5 max-w-md text-white/70">
          The page you requested is not available. Return to the NEXLIB homepage to continue.
        </p>
        <Link href="/" className="mt-8 inline-flex min-h-12 items-center bg-[var(--accent)] px-6 text-sm font-bold">
          Return home
        </Link>
      </div>
    </main>
  );
}
