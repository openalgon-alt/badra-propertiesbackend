import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, SectionHeader } from "@/components/site/SiteLayout";
import { InquiryForm } from "@/components/site/InquiryForm";
import { MapPin, Phone, Mail, MessageCircle, Clock } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Badra Properties — Discuss Your Property Goals" },
      { name: "description", content: "Connect with Badra Properties advisors. Send an inquiry, call, WhatsApp or email — let's discuss your real estate goals." },
      { property: "og:title", content: "Contact Badra Properties" },
      { property: "og:description", content: "Talk to a property advisor today." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="bg-navy-deep text-white py-24">
        <div className="mx-auto max-w-5xl container-px text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">Contact</span>
          <h1 className="mt-5 text-4xl md:text-5xl font-semibold leading-tight">Let's discuss your property goals</h1>
          <p className="mt-6 text-white/75 leading-relaxed max-w-2xl mx-auto">
            Whether you're investing, buying, or partnering with us — our advisors are ready to help.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl container-px grid gap-10 lg:grid-cols-3">
          {[
            { icon: Phone, title: "Call Us", value: "+91 99999 99999", href: "tel:+919999999999" },
            { icon: MessageCircle, title: "WhatsApp", value: "Chat with an advisor", href: "https://wa.me/919999999999" },
            { icon: Mail, title: "Email", value: "hello@badraproperties.com", href: "mailto:hello@badraproperties.com" },
          ].map((c) => (
            <a key={c.title} href={c.href} className="rounded-2xl bg-card border border-border p-7 hover-lift block">
              <div className="h-12 w-12 rounded-xl gradient-gold flex items-center justify-center">
                <c.icon className="h-5 w-5 text-navy-deep" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-foreground">{c.title}</h3>
              <p className="mt-2 text-muted-foreground">{c.value}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl container-px grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl bg-card border border-border p-8 md:p-10 shadow-soft">
            <SectionHeader align="left" eyebrow="Send Inquiry" title="Connect with our advisors" />
            <div className="mt-8">
              <InquiryForm />
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl overflow-hidden border border-border shadow-soft aspect-[4/3] bg-secondary">
              <iframe
                title="Badra Properties Office"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.55%2C12.93%2C77.66%2C13.02&layer=mapnik"
                className="h-full w-full"
                loading="lazy"
              />
            </div>
            <div className="rounded-2xl bg-navy-deep text-white p-8">
              <h3 className="text-lg font-semibold">Office</h3>
              <ul className="mt-5 space-y-4 text-sm text-white/80">
                <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-gold" /> Bengaluru, Karnataka, India</li>
                <li className="flex gap-3"><Clock className="h-4 w-4 mt-0.5 text-gold" /> Mon – Sat · 10:00 AM – 7:00 PM</li>
                <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-gold" /> +91 99999 99999</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
