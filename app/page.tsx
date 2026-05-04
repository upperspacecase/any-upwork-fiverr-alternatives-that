import HeroDemo from "@/components/HeroDemo";
import WaitlistForm from "@/components/WaitlistForm";

const cities = [
  "WARSAW",
  "CAIRO",
  "SÃO PAULO",
  "MANILA",
  "LAGOS",
  "KARACHI",
  "KYIV",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-canvas">
      <div className="mx-auto max-w-[1180px] px-6 py-16 sm:px-10 sm:py-24 lg:px-14 lg:py-28">
        <section className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-rule bg-white/60 px-3 py-1.5 text-xs font-medium tracking-wide text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Clients onboard first · Freelancer waves open after
            </div>
            <h1 className="text-balance text-[44px] font-bold leading-[0.98] tracking-tightest text-ink sm:text-[60px] lg:text-[72px]">
              Upwork takes <span className="text-[#B42020]">$150</span> from a
              <br className="hidden sm:block" /> $1,500 month. We take{" "}
              <span className="text-accent">nothing</span>.
            </h1>
            <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-ink/80 lg:max-w-[46ch]">
              Clients cover a flat platform fee at hire. You keep 100% of what
              you bill — no commission, no Connects, no escrow.
            </p>
            <p className="mt-4 max-w-[34ch] text-lg leading-relaxed text-muted lg:max-w-[40ch]">
              For designers, developers, writers, and VAs in Warsaw, Cairo, São
              Paulo, and Manila — keep every dollar you bill.
            </p>
            <div className="mt-10 max-w-[520px]">
              <WaitlistForm />
            </div>
            <ul className="mt-7 flex max-w-[520px] flex-wrap gap-x-5 gap-y-2 text-xs font-medium uppercase tracking-[0.14em] text-muted">
              <li>0% commission, ever</li>
              <li aria-hidden="true">·</li>
              <li>No bidding fees</li>
              <li aria-hidden="true">·</li>
              <li>No 14-day escrow holds</li>
            </ul>
          </div>

          <div className="lg:col-span-6 lg:pt-2">
            <div className="mb-3 flex items-center justify-between text-xs uppercase tracking-[0.14em] text-muted">
              <span>Live demo · 0% commission</span>
              <span className="font-mono">$1,500 → $1,500</span>
            </div>
            <HeroDemo />
          </div>
        </section>

        <section className="mt-28 border-t border-rule pt-12 sm:mt-36">
          <p className="mb-7 text-xs uppercase tracking-[0.18em] text-muted">
            Built for freelancers in
          </p>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-5">
            {cities.map((city) => (
              <li
                key={city}
                className="text-base font-semibold tracking-[0.18em] text-ink/75"
              >
                {city}
              </li>
            ))}
          </ul>
        </section>

        <footer className="mt-24 flex flex-col items-start justify-between gap-5 border-t border-rule pt-8 sm:flex-row sm:items-center">
          <div className="text-xs text-muted">
            © {new Date().getFullYear()} Take Nothing
          </div>
          <nav className="flex flex-wrap gap-7 text-sm text-ink/80">
            <a
              className="cursor-pointer transition-colors duration-150 hover:text-accent"
              href="/privacy"
            >
              Privacy
            </a>
            <a
              className="cursor-pointer transition-colors duration-150 hover:text-accent"
              href="/terms"
            >
              Terms
            </a>
            <a
              className="cursor-pointer transition-colors duration-150 hover:text-accent"
              href="mailto:hello@takenothing.example"
            >
              Contact
            </a>
            <a
              className="cursor-pointer transition-colors duration-150 hover:text-accent"
              href="https://twitter.com"
              rel="noreferrer noopener"
              target="_blank"
            >
              Twitter
            </a>
            <a
              className="cursor-pointer transition-colors duration-150 hover:text-accent"
              href="https://github.com"
              rel="noreferrer noopener"
              target="_blank"
            >
              GitHub
            </a>
          </nav>
        </footer>
      </div>
    </main>
  );
}
