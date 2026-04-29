import { Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/pricing", label: "Pricing" },
  { to: "/in-home-estimate", label: "In-Home Estimate" },
  { to: "/moving-tips", label: "Advice" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
      style={{
        background: scrolled
          ? "linear-gradient(180deg, oklch(1 0 0 / 0.95) 0%, oklch(1 0 0 / 0.92) 100%)"
          : "linear-gradient(180deg, oklch(1 0 0 / 0.85) 0%, oklch(1 0 0 / 0.6) 100%)",
        backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "blur(8px)",
        borderBottom: scrolled ? "1px solid oklch(0.42 0.15 20 / 0.12)" : "1px solid transparent",
      }}
    >
      <div className="mx-auto max-w-7xl px-5 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 group" aria-label="Fast Movers home">
          <div
            className="w-10 h-10 rounded-md flex items-center justify-center font-display font-black text-lg text-white"
            style={{
              background: "var(--gradient-maroon)",
              boxShadow: "var(--shadow-maroon)",
            }}
          >
            FM
          </div>
          <div className="leading-tight">
            <div className="font-display font-black text-lg tracking-wider text-satin">
              FAST MOVERS
            </div>
            <div className="text-[10px] tracking-[0.22em] text-muted-foreground uppercase">
              Top Rated · Winchester, TN & Surrounding Counties
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-3 py-2 text-sm font-display font-semibold tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors relative group"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: true }}
            >
              {item.label}
              <span
                className="absolute left-3 right-3 bottom-1 h-px scale-x-0 group-hover:scale-x-100 transition-transform origin-left"
                style={{ background: "var(--gradient-maroon)" }}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:9314341995"
            className="hidden sm:inline-flex btn-liquid !py-2.5 !px-4 !text-xs"
          >
            <Phone size={14} />
            (931) 434-1995
          </a>
          <button
            className="lg:hidden p-2 rounded-md border"
            style={{ borderColor: "oklch(0.42 0.15 20 / 0.3)" }}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden mx-5 mt-3 glass-panel p-3">
          <nav className="flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-sm font-display tracking-wider uppercase border-b border-border last:border-0 hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:9314341995"
              className="mt-3 btn-liquid"
              onClick={() => setOpen(false)}
            >
              <Phone size={14} /> Call (931) 434-1995
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
