import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight, ShieldCheck, MapPinned, Building2, Briefcase, Users, Compass, Sparkles,
  CheckCircle2, Phone, MessageCircle, Star, TrendingUp, Handshake, Award, X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { SiteLayout, SectionHeader } from "@/components/site/SiteLayout";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { getPopupConfig } from "@/lib/popup-server";
import { getProperties } from "@/lib/properties-server";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Badra Properties — Trusted Real Estate Advisors for Premium Plots & Land" },
      { name: "description", content: "Discover premium plots, lands and builder projects with Badra Properties — trusted real estate advisors connecting buyers with verified investment opportunities across India." },
      { property: "og:title", content: "Badra Properties — Premium Real Estate Advisory" },
      { property: "og:description", content: "Trusted property advisors for plots, lands and builder projects in India." },
    ],
  }),
  loader: async () => {
    const popupConfig = await getPopupConfig();
    const properties = await getProperties();
    return { popupConfig, properties };
  },
  component: HomePage,
});

const stats = [
  { icon: Users, value: "100+", label: "Property Consultations" },
  { icon: Handshake, value: "Trusted", label: "Builder Network" },
  { icon: ShieldCheck, value: "Verified", label: "Land Opportunities" },
  { icon: Compass, value: "Personalized", label: "Investment Guidance" },
];

const services = [
  { icon: MapPinned, title: "Plot Sales", desc: "Premium residential and commercial plots from trusted developers." },
  { icon: TrendingUp, title: "Land Investments", desc: "High-potential land parcels for long-term wealth creation." },
  { icon: Building2, title: "Builder Project Marketing", desc: "End-to-end marketing for builder inventory and launches." },
  { icon: Compass, title: "Property Advisory", desc: "Independent guidance backed by deep market knowledge." },
  { icon: Briefcase, title: "Seller Representation", desc: "Strategic representation for landowners and developers." },
  { icon: Sparkles, title: "Investment Consultation", desc: "Tailored strategies aligned with your financial goals." },
];

const why = [
  { icon: ShieldCheck, title: "Verified Property Listings" },
  { icon: Handshake, title: "Direct Builder & Landowner Network" },
  { icon: Award, title: "Transparent Advisory" },
  { icon: Users, title: "Personalized Property Matching" },
  { icon: TrendingUp, title: "Investment-Focused Guidance" },
  { icon: CheckCircle2, title: "End-to-End Support" },
];

const testimonials = [
  { name: "Rajeev Menon", role: "Investor, Bengaluru", text: "Badra's team guided us to a plot that has appreciated remarkably. Their advice is always honest and data-driven." },
  { name: "Anita Sharma", role: "First-time Buyer", text: "From shortlisting to documentation — every step felt safe. Truly a trusted advisor, not just a broker." },
  { name: "Vikram Reddy", role: "Builder Partner", text: "Their marketing approach is professional and refined. They bring serious, qualified buyers — every time." },
];

function HomePage() {
  const { popupConfig, properties } = Route.useLoaderData();
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (popupConfig?.enabled && popupConfig?.imageUrl) {
      const hasSeenPopup = sessionStorage.getItem("hasSeenPopup");
      if (!hasSeenPopup) {
        const timer = setTimeout(() => setShowPopup(true), 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [popupConfig]);

  const handleClosePopup = () => {
    setShowPopup(false);
    sessionStorage.setItem("hasSeenPopup", "true");
  };

  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative -mt-20 min-h-[92vh] flex items-center overflow-hidden">
        <img
          src={heroImg}
          alt="Premium plotted township aerial view"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-navy-deep/40" />
        <div className="relative z-10 mx-auto max-w-7xl container-px pt-28 pb-20 w-full">
          <div className="max-w-3xl reveal">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/90">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" /> Premium Property Advisory
            </div>
            <h1 className="mt-6 text-4xl md:text-6xl font-semibold text-white leading-[1.05]">
              Trusted Real Estate Advisors for{" "}
              <span className="text-gold">Premium Plots</span> & Land Investments
            </h1>
            <p className="mt-6 text-lg text-white/80 leading-relaxed max-w-2xl">
              We help buyers discover high-potential properties directly from trusted builders,
              developers, and landowners.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gold text-navy-deep px-6 py-3.5 text-sm font-semibold hover:brightness-110 transition shadow-gold"
              >
                Explore Properties <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 text-white px-6 py-3.5 text-sm font-medium hover:bg-white/10 transition"
              >
                Schedule Consultation
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-white/80">
              {["Verified Listings", "RERA-Aware Advisory", "End-to-End Support"].map((t) => (
                <div key={t} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-4 w-4 text-gold" /> {t}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STATS */}
      <section className="relative -mt-16 z-20">
        <div className="mx-auto max-w-7xl container-px">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-card border border-border rounded-2xl shadow-elegant p-6 md:p-8">
            {stats.map((s) => (
              <div key={s.label} className="flex items-center gap-4 px-2">
                <div className="h-12 w-12 rounded-xl bg-gold-soft flex items-center justify-center">
                  <s.icon className="h-5 w-5 text-navy-deep" />
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-semibold text-foreground">{s.value}</p>
                  <p className="text-xs md:text-sm text-muted-foreground">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl container-px">
          <SectionHeader
            eyebrow="What We Offer"
            title="End-to-End Real Estate Advisory"
            description="From first-time investors to seasoned buyers and builder partners — we tailor every engagement to your goals."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <div key={s.title} className="group rounded-2xl border border-border bg-card p-7 hover-lift">
                <div className="h-12 w-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-gold transition-colors">
                  <s.icon className="h-5 w-5 text-navy-deep" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24 bg-secondary/40">
        <div className="mx-auto max-w-7xl container-px grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader
              align="left"
              eyebrow="Why Badra Properties"
              title="Premium advisory built on transparency and trust"
              description="We don't just list properties — we partner with you across the journey, ensuring every decision is informed, secure and aligned with your investment outlook."
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {why.map((w) => (
              <div key={w.title} className="rounded-xl bg-card border border-border p-5 flex items-start gap-4 hover-lift">
                <div className="h-10 w-10 rounded-lg gradient-gold flex items-center justify-center shrink-0">
                  <w.icon className="h-5 w-5 text-navy-deep" />
                </div>
                <p className="text-sm font-medium text-foreground pt-1.5">{w.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl container-px">
          <SectionHeader
            eyebrow="Featured Opportunities"
            title="Hand-picked premium projects"
            description="A curated selection of high-potential plots, land parcels and builder inventory."
          />
          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {properties.map((p) => (
              <article key={p.id} className="group rounded-2xl overflow-hidden bg-card border border-border hover-lift">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  {p.imgUrl && (
                    <img src={p.imgUrl} alt={p.name} loading="lazy" width={1024} height={768}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  )}
                  <span className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.18em] rounded-full bg-navy-deep/85 text-white px-3 py-1.5 backdrop-blur">
                    {p.tag}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground flex items-center gap-1.5">
                    <MapPinned className="h-3.5 w-3.5 text-gold" /> {p.location}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                    <p className="text-sm"><span className="text-muted-foreground">From </span><span className="font-semibold text-foreground">{p.price}</span></p>
                    <Link to="/contact" className="inline-flex items-center gap-1 text-sm font-medium text-navy hover:text-gold transition">
                      Enquire <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-secondary/40">
        <div className="mx-auto max-w-7xl container-px">
          <SectionHeader
            eyebrow="Client Stories"
            title="Trusted by buyers, investors & builders"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="rounded-2xl bg-card border border-border p-7 hover-lift">
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <blockquote className="mt-5 text-foreground/90 leading-relaxed text-[15px]">
                  "{t.text}"
                </blockquote>
                <figcaption className="mt-6 pt-5 border-t border-border">
                  <p className="font-semibold text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px">
          <div className="relative overflow-hidden rounded-3xl bg-navy-deep text-white p-10 md:p-16 shadow-elegant">
            <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-center">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold">Ready to Invest?</span>
                <h2 className="mt-3 text-3xl md:text-4xl font-semibold">
                  Looking for the right property investment?
                </h2>
                <p className="mt-4 text-white/75 max-w-xl">
                  Speak with a Badra advisor today and explore opportunities tailored to your goals.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row md:flex-col gap-3 md:items-stretch">
                <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-gold text-navy-deep px-6 py-3.5 text-sm font-semibold hover:brightness-110 transition">
                  <Phone className="h-4 w-4" /> Talk to an Advisor
                </Link>
                <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 text-white px-6 py-3.5 text-sm font-medium hover:bg-white/10 transition">
                  <MessageCircle className="h-4 w-4" /> Contact on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPUP POSTER */}
      <Dialog open={showPopup} onOpenChange={(open) => !open && handleClosePopup()}>
        <DialogContent className="max-w-[90vw] md:max-w-2xl p-0 overflow-hidden bg-transparent border-none shadow-2xl [&>button]:hidden">
          <div className="relative">
            <button 
              onClick={handleClosePopup}
              className="absolute right-4 top-4 z-50 rounded-full bg-black/60 p-2 text-white hover:bg-black/90 backdrop-blur-md transition"
            >
              <X className="h-4 w-4" />
            </button>
            {popupConfig?.imageUrl && (
              <img 
                src={popupConfig.imageUrl} 
                alt="Special Announcement" 
                className="w-full h-auto max-h-[85vh] object-contain rounded-xl"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </SiteLayout>
  );
}
