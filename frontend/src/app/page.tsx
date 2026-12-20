import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Database,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const capabilities = [
  {
    title: "Library operations",
    description: "Coordinate cataloguing, circulation, acquisitions and membership from one operational workspace.",
    icon: BookOpen,
  },
  {
    title: "Resource discovery",
    description: "Give readers a clear route to print holdings and digital resources through a unified catalogue.",
    icon: Search,
  },
  {
    title: "Digital repository",
    description: "Organise theses, publications and institutional collections with structured access and preservation.",
    icon: Database,
  },
  {
    title: "Institutional insights",
    description: "Understand collection activity, circulation patterns and service performance through reports.",
    icon: BarChart3,
  },
  {
    title: "Access and identity",
    description: "Manage patron accounts, staff responsibilities and permissions with clear role boundaries.",
    icon: Users,
  },
  {
    title: "Knowledge services",
    description: "Create a foundation for assisted discovery and research services as institutional needs evolve.",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="overflow-hidden bg-[var(--navy)] text-white">
          <div className="container grid min-h-[650px] items-stretch gap-0 py-12 lg:grid-cols-[0.92fr_1.08fr] lg:py-0">
            <div className="relative z-10 flex flex-col justify-center py-8 lg:py-20 lg:pr-12">
              <p className="mb-7 max-w-xl text-sm font-semibold leading-6 text-[#b9d7cf]">
                Library operations, collections and research in one institutional platform.
              </p>
              <h1 className="display-heading max-w-[760px] text-[clamp(2.8rem,5.4vw,5.5rem)] font-semibold">
                Knowledge deserves better infrastructure.
              </h1>
              <p className="body-copy mt-7 text-lg leading-8 text-white/78">
                NEXLIB connects library operations, academic collections and institutional research through one digital platform.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-6">
                <Link
                  href="/platform"
                  className="inline-flex min-h-14 items-center justify-center bg-[var(--accent)] px-6 text-sm font-bold text-white transition-colors duration-200 hover:bg-[var(--accent-strong)]"
                >
                  Explore the platform <ArrowUpRight className="ml-3" size={18} />
                </Link>
                <Link
                  href="/request-demo"
                  className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-white underline decoration-white/55 underline-offset-8 transition-colors duration-200 hover:text-[#b9d7cf]"
                >
                  See NEXLIB in action <ArrowRight size={16} />
                </Link>
              </div>
              <div className="mt-16 grid max-w-2xl grid-cols-1 gap-6 border-t border-white/20 pt-7 sm:grid-cols-3">
                <div>
                  <p className="text-sm font-semibold">Connected operations</p>
                  <p className="mt-1 text-xs leading-5 text-white/65">Core library workflows in one place.</p>
                </div>
                <div>
                  <p className="text-sm font-semibold">Institutional control</p>
                  <p className="mt-1 text-xs leading-5 text-white/65">Roles, permissions and accountable access.</p>
                </div>
                <div>
                  <p className="text-sm font-semibold">Built to extend</p>
                  <p className="mt-1 text-xs leading-5 text-white/65">A modular foundation for evolving needs.</p>
                </div>
              </div>
            </div>
            <div className="hero-image relative min-h-[360px] overflow-hidden lg:-mr-[calc((100vw-min(100vw,1440px))/2)] lg:min-h-[650px]">
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,44,59,0.16),rgba(16,44,59,0.03))]" />
              <div className="absolute bottom-6 left-6 max-w-[260px] bg-[var(--navy)]/95 p-5 text-white sm:bottom-10 sm:left-10">
                <p className="text-sm font-semibold">One connected knowledge environment</p>
                <p className="mt-2 text-xs leading-5 text-white/70">A considered digital foundation for library teams, readers and researchers.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24">
          <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <h2 className="section-heading max-w-[570px] text-4xl font-semibold text-[var(--navy)] sm:text-5xl">
              More than a library system.
            </h2>
            <div className="max-w-2xl">
              <p className="text-lg leading-8 text-[var(--text-muted)]">
                NEXLIB brings library management, resource discovery, digital preservation and institutional reporting into a connected environment. Each capability supports a practical part of the institution’s knowledge lifecycle.
              </p>
              <Link href="/platform" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[var(--accent-strong)] hover:underline">
                Understand the platform <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-[var(--surface)] py-20 sm:py-24">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
              <h2 className="section-heading max-w-[520px] text-4xl font-semibold text-[var(--navy)] sm:text-5xl">
                One platform for the work of a modern library.
              </h2>
              <p className="body-copy max-w-2xl text-base leading-7 text-[var(--text-muted)]">
                From the catalogue desk to the institutional repository, NEXLIB provides connected capabilities without forcing every team into the same workflow.
              </p>
            </div>

            <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                return (
                  <article key={capability.title} className={index === 0 ? "xl:col-span-1" : ""}>
                    <div className="flex items-start gap-5">
                      <span className="grid h-12 w-12 shrink-0 place-items-center bg-white text-[var(--accent-strong)]">
                        <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold tracking-[-0.03em] text-[var(--navy)]">{capability.title}</h3>
                        <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--text-muted)]">{capability.description}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[var(--navy)] py-20 text-white sm:py-24">
          <div className="container grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="section-heading max-w-3xl text-4xl font-semibold sm:text-5xl">
                See how NEXLIB could work across your institution.
              </h2>
              <p className="body-copy mt-5 text-base leading-7 text-white/70">
                Discuss your library structure, collections and operational requirements with the NEXLIB team.
              </p>
            </div>
            <Link href="/request-demo" className="inline-flex min-h-14 items-center justify-center bg-[var(--accent)] px-6 text-sm font-bold text-white transition-colors duration-200 hover:bg-[var(--accent-strong)]">
              Request a demonstration <ArrowUpRight className="ml-3" size={18} />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
