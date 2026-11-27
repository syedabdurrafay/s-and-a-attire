import Link from "next/link";
import { MotifDivider } from "./Newsletter";

const WHATSAPP_NUMBER = "923102275215";
const DISPLAY_PHONE = "+92 310 2275215";

const SHOP_LINKS = [
  { label: "New In", href: "/shop" },
  { label: "Check Shirts", href: "/shop?category=Check%20Shirts" },
  { label: "Shirts", href: "/shop?category=Shirts" },
  { label: "T-Shirts", href: "/shop?category=T-Shirts" },
  { label: "Jackets", href: "/shop?category=Jackets" },
];

const COMPANY_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Track Order", href: "/contact" },
];

const PERKS = ["Cash on Delivery", "15-Day Easy Returns", "Quality Assured"];

function FooterHeading({ children }) {
  return (
    <p className="font-mono text-xs sm:text-[13px] uppercase tracking-widest2 text-rust-light">
      {children}
    </p>
  );
}

function FooterLink({ href, children }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center text-[15px] text-ink/70 hover:text-ink transition-colors focus-ring"
    >
      <span className="relative">
        {children}
        <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-rust transition-all duration-300 group-hover:w-full" />
      </span>
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="bg-paper border-t border-ink/10 overflow-hidden">
      <MotifDivider />

      {/* ---------- Top: brand + WhatsApp call-to-action ---------- */}
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-12 grid gap-10 lg:grid-cols-2 lg:items-end">
        <div>
          <p className="font-display text-4xl sm:text-5xl leading-none text-ink">
            S &amp; A <span className="font-sans text-base sm:text-lg uppercase tracking-[0.4em] text-ink/60 align-middle ml-2">Attire</span>
          </p>
          <p className="mt-5 max-w-md text-base leading-relaxed text-ink/65">
            A Karachi-based clothing label. Everyday fits, cut for the city, for men, women and kids.
          </p>
        </div>

        <div className="lg:justify-self-end w-full lg:w-auto">
          <p className="font-mono text-xs uppercase tracking-widest2 text-ink/50 mb-3">
            Questions or custom orders?
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-ink text-paper px-8 py-4 font-mono text-xs sm:text-[13px] uppercase tracking-widest2 hover:bg-rust transition-colors focus-ring"
          >
            Chat on WhatsApp
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
      </div>

      {/* ---------- Link columns ---------- */}
      <div className="mx-auto max-w-7xl px-4 pb-14">
        <div className="border-t border-ink/10 pt-12 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10">
          <div>
            <FooterHeading>Shop</FooterHeading>
            <ul className="mt-5 flex flex-col gap-3.5">
              {SHOP_LINKS.map((l) => (
                <li key={l.label}>
                  <FooterLink href={l.href}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <FooterHeading>Company</FooterHeading>
            <ul className="mt-5 flex flex-col gap-3.5">
              {COMPANY_LINKS.map((l) => (
                <li key={l.label}>
                  <FooterLink href={l.href}>{l.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <FooterHeading>Contact</FooterHeading>
            <ul className="mt-5 flex flex-col gap-3.5">
              <li>
                <a
                  href={`tel:+${WHATSAPP_NUMBER}`}
                  className="text-[15px] text-ink/70 hover:text-ink transition-colors focus-ring"
                >
                  {DISPLAY_PHONE}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] text-ink/70 hover:text-ink transition-colors focus-ring"
                >
                  WhatsApp us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Perks */}
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-ink/10 pt-8">
          {PERKS.map((p) => (
            <li key={p} className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest2 text-ink/60">
              <span className="h-1.5 w-1.5 rounded-full bg-rust" aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      {/* ---------- Oversized wordmark ---------- */}
      <div aria-hidden="true" className="select-none pointer-events-none px-4">
        <p className="mx-auto max-w-7xl font-display leading-[0.8] tracking-tight text-ink/[0.06] text-[26vw] sm:text-[18vw] lg:text-[15rem] whitespace-nowrap text-center">
          S &amp; A
        </p>
      </div>

      {/* ---------- Bottom bar ---------- */}
      <div className="border-t border-ink/10">
        <div className="mx-auto max-w-7xl px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-[13px] text-ink/55 font-mono">
          <p>&copy; {new Date().getFullYear()} S &amp; A Attire. All rights reserved.</p>
          <p>Designed &amp; built in Karachi, Pakistan.</p>
        </div>
      </div>
    </footer>
  );
}