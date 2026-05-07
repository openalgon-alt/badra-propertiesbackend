import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-navy-deep text-primary-foreground">
      <div className="mx-auto max-w-7xl container-px py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-md gradient-gold text-navy-deep font-bold">B</span>
            <div>
              <p className="font-display font-semibold">Badra Properties</p>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">Real Estate Advisory</p>
            </div>
          </div>
          <p className="mt-5 text-sm text-white/70 leading-relaxed">
            Trusted advisors for premium plots, lands and builder projects across India.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="h-9 w-9 rounded-full border border-white/15 inline-flex items-center justify-center hover:bg-gold hover:text-navy-deep hover:border-gold transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/90">Quick Links</h4>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li><Link to="/" className="hover:text-gold">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold">About</Link></li>
            <li><Link to="/careers" className="hover:text-gold">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/90">Services</h4>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li>Plot Sales</li>
            <li>Land Investments</li>
            <li>Builder Project Marketing</li>
            <li>Property Advisory</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white/90">Get in Touch</h4>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-0.5 text-gold" /> Bengaluru, Karnataka, India</li>
            <li className="flex items-start gap-3"><Phone className="h-4 w-4 mt-0.5 text-gold" /> +91 99999 99999</li>
            <li className="flex items-start gap-3"><Mail className="h-4 w-4 mt-0.5 text-gold" /> hello@badraproperties.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl container-px py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>© {new Date().getFullYear()} Badra Properties. All rights reserved.</p>
          <p>Crafted with care for trusted real estate advisory.</p>
        </div>
      </div>
    </footer>
  );
}
