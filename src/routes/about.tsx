import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, SectionHeader } from "@/components/site/SiteLayout";
import { Target, Eye, Linkedin } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Badra Properties — Trusted Real Estate Advisory in India" },
      { name: "description", content: "Learn about Badra Properties — a trusted real estate advisory specializing in plots, lands and builder projects, led by experienced property advisors." },
      { property: "og:title", content: "About Badra Properties" },
      { property: "og:description", content: "Trusted advisory for plots, lands and builder projects." },
    ],
  }),
  component: AboutPage,
});

const team = [
  { name: "Badra (Vinay Kumar)", role: "Founder & Lead Property Advisor", initials: "BV" },
  { name: "Mr. Charan", role: "Director — Client Advisory & Investments", initials: "CH" },
  { name: "Mr. Santhosh", role: "Director — Land Acquisitions & Seller Relations", initials: "SA" },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="bg-navy-deep text-white py-24">
        <div className="mx-auto max-w-5xl container-px text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">About Us</span>
          <h1 className="mt-5 text-4xl md:text-5xl font-semibold leading-tight">About Badra Properties</h1>
          <p className="mt-6 text-white/75 leading-relaxed max-w-3xl mx-auto">
            Badra Properties is a trusted real estate advisory and property marketing company specializing in plots, lands, and builder projects. We work closely with developers, builders, and landowners to connect buyers with high-potential investment opportunities and premium properties.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl container-px grid gap-10 md:grid-cols-2">
          {[
            { icon: Target, title: "Our Mission", text: "To help clients make secure and profitable real estate decisions through trusted advisory and verified opportunities." },
            { icon: Eye, title: "Our Vision", text: "To become one of the most trusted property advisory brands in India." },
          ].map((m) => (
            <div key={m.title} className="rounded-2xl bg-card border border-border p-10 hover-lift">
              <div className="h-12 w-12 rounded-xl gradient-gold flex items-center justify-center">
                <m.icon className="h-5 w-5 text-navy-deep" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-foreground">{m.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{m.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 bg-secondary/40">
        <div className="mx-auto max-w-7xl container-px">
          <SectionHeader eyebrow="Our Pillars" title="What we stand for" />
          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {["Transparency", "Market Knowledge", "Personalized Guidance", "Long-term Client Trust"].map((p) => (
              <div key={p} className="rounded-xl bg-card border border-border p-6 text-center hover-lift">
                <div className="mx-auto h-10 w-10 rounded-full bg-gold-soft flex items-center justify-center text-navy-deep font-semibold">✦</div>
                <p className="mt-4 font-medium text-foreground">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl container-px">
          <SectionHeader eyebrow="Leadership" title="Meet our advisors" description="Experienced professionals committed to your real estate success." />
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {team.map((m) => (
              <div key={m.name} className="group rounded-2xl bg-card border border-border overflow-hidden hover-lift">
                <div className="aspect-[4/3] bg-gradient-to-br from-navy to-navy-deep relative flex items-center justify-center">
                  <div className="absolute inset-0 opacity-30 mix-blend-overlay" style={{ backgroundImage: "radial-gradient(circle at 30% 20%, oklch(0.78 0.12 80) 0%, transparent 60%)" }} />
                  <span className="relative font-display text-5xl font-semibold text-white/90 tracking-tight">{m.initials}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-foreground">{m.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{m.role}</p>
                  <a href="#" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-navy hover:text-gold transition">
                    <Linkedin className="h-4 w-4" /> Connect
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
