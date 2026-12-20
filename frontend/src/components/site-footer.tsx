import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--navy)] py-14 text-white">
      <div className="container grid gap-10 md:grid-cols-[1.3fr_2fr]">
        <div>
          <Link href="/" className="text-2xl font-bold tracking-[-0.06em]">NEXLIB</Link>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">
            Intelligent library infrastructure for institutions that manage, preserve and share knowledge.
          </p>
          <p className="mt-6 text-xs text-white/55">A NEXTAR Quantum Systems product.</p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <h2 className="text-sm font-bold">Platform</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li><Link href="/platform">Overview</Link></li>
              <li><Link href="/features">Features</Link></li>
              <li><Link href="/solutions">Solutions</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold">Company</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li><Link href="/about">About NEXLIB</Link></li>
              <li><Link href="/institutions">Institutions</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-sm font-bold">Get started</h2>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li><Link href="/request-demo">Request a demo</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
              <li><Link href="/terms">Terms</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-white/55 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} NEXTAR Quantum Systems. All rights reserved.</span>
        <span>NEXLIB — Intelligent Library Infrastructure.</span>
      </div>
    </footer>
  );
}
