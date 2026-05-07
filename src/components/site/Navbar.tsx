import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 bg-background/95 backdrop-blur-md border-b border-border shadow-soft ${
        scrolled ? "py-2" : "py-0"
      }`}
    >
      <div className="mx-auto max-w-7xl container-px h-18 md:h-20 flex items-center justify-between py-4">
        <Link to="/" className="flex items-center group">
          {/* LOGO */}
          <img 
            src="/BADRA.svg" 
            alt="Badra Properties Logo" 
            className="h-16 md:h-20 w-auto object-contain py-1 logo-entrance"
            onError={(e) => {
              // Fallback if badra.png doesn't exist yet
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          {/* Fallback Text Logo */}
          <div className="flex items-center gap-2.5 hidden">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-md gradient-gold text-navy-deep font-bold text-lg shadow-soft">
              B
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display font-semibold text-foreground tracking-tight">Badra</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Properties</span>
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors relative"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+919999999999"
            className="text-sm font-medium text-foreground/80 hover:text-foreground inline-flex items-center gap-2"
          >
            <Phone className="h-4 w-4 text-gold" /> +91 99999 99999
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-full bg-navy text-primary-foreground text-sm font-medium px-5 py-2.5 hover:bg-navy-deep transition-colors shadow-soft"
          >
            Consult Now
          </Link>
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-foreground"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-t border-border">
          <div className="container-px py-4 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-2 py-3 text-base font-medium text-foreground/90 rounded-md hover:bg-muted"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-navy text-primary-foreground text-sm font-medium px-5 py-3"
            >
              Consult Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
