"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const serviceLinks = [
  { href: "/services/flyer-distribution", label: "Flyer distribution" },
  { href: "/services/letterbox-distribution", label: "Letterbox drop" },
  { href: "/services/targeted-flyer-distribution", label: "Targeted distribution" },
  { href: "/services/gps-tracked-flyer-distribution", label: "GPS-tracked delivery" },
  { href: "/services/catalogue-delivery", label: "Catalogue delivery" },
  { href: "/services/pamphlet-delivery", label: "Pamphlet delivery" },
];

const navLinks = [
  { href: "/melbourne/flyer-distribution-melbourne", label: "Suburbs" },
  { href: "/industries", label: "Industries" },
  { href: "/letterbox-drop-cost", label: "Pricing" },
  { href: "/portfolio", label: "Our clients" },
  { href: "/blog", label: "Blog" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => {
    setOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className={`site-header sticky top-0 z-40 bg-teal-deep text-white transition-colors duration-300 ${scrolled || open ? "is-solid" : ""}`}>
      <div className="max-w-[1344px] mx-auto flex items-center gap-7 min-h-[76px] px-[clamp(20px,4vw,48px)] py-3.5">
        <Link href="/" aria-label="South East Flyers home" className="flex items-center shrink-0">
          <Image
            src="/images/redesign/sef-logo.png"
            alt="South East Flyers and Marketing Solutions"
            width={820}
            height={188}
            className="h-[42px] w-auto brightness-0 invert"
            priority
          />
        </Link>

        <nav aria-label="Main" className="lg:flex hidden items-center gap-6 font-heading text-[15px] font-medium ml-3">
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setServicesOpen(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setServicesOpen(false);
                servicesButtonRef.current?.focus();
              }
            }}
          >
            <button
              ref={servicesButtonRef}
              type="button"
              aria-haspopup="true"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((v) => !v)}
              className="flex items-center gap-1 min-h-11 text-white no-underline hover:text-white/75 transition-colors"
            >
              Services
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`transition-transform ${servicesOpen ? "rotate-180" : ""}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2 min-w-[244px] z-40">
                <ul className="list-none m-0 p-2 bg-white rounded-card border border-line shadow-[0_24px_48px_-28px_rgba(4,60,60,0.45)]">
                  {serviceLinks.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        onClick={() => setServicesOpen(false)}
                        className="block px-3.5 py-2.5 rounded-input text-ink no-underline hover:bg-cream hover:text-navy transition-colors"
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-white no-underline hover:text-white/75 transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <a
            href="tel:0402824070"
            className="hidden lg:flex items-center gap-2 text-white no-underline font-heading font-semibold text-[15px] [font-variant-numeric:tabular-nums] hover:text-white/75 transition-colors"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
            </svg>
            0402 824 070
          </a>
          <Link
            href="/contact"
            data-quote-cta
            className="press hidden sm:inline-flex items-center min-h-11 px-[20px] rounded-btn bg-white text-ink no-underline font-heading font-bold text-sm whitespace-nowrap hover:bg-cream transition-colors"
          >
            Get a free quote
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Menu"}
            className="lg:hidden flex items-center justify-center w-11 h-11 rounded-btn border border-white/70 bg-transparent text-white"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`mobile-menu-panel lg:hidden ${open ? "is-open" : ""}`}
        inert={!open}
      >
        <div className="overflow-hidden">
          <nav id="mobile-nav" aria-label="Main" className="flex flex-col font-heading text-[17px] font-semibold px-[clamp(20px,4vw,48px)] pt-2 pb-5">
            <button
              type="button"
              aria-expanded={mobileServicesOpen}
              aria-controls="mobile-services"
              onClick={() => setMobileServicesOpen((v) => !v)}
              className="flex items-center justify-between w-full text-white no-underline py-3 min-h-11"
            >
              Services
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className={`transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`}
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            {mobileServicesOpen && (
              <ul id="mobile-services" className="list-none m-0 pl-3 flex flex-col border-l border-white/25 ml-1 mb-1">
                {serviceLinks.map((s) => (
                  <li key={s.href}>
                    <Link
                      href={s.href}
                      onClick={closeMobile}
                      className="block text-white no-underline py-2.5 min-h-11 text-[15px] font-semibold"
                    >
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} onClick={closeMobile} className="text-white no-underline py-3 min-h-11">
                {l.label}
              </Link>
            ))}
            <a href="tel:0402824070" onClick={closeMobile} className="text-white no-underline py-3 min-h-11 [font-variant-numeric:tabular-nums]">
              Call 0402 824 070
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
