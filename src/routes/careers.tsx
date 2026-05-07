import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, SectionHeader } from "@/components/site/SiteLayout";
import { Briefcase, TrendingUp, Users, Sparkles, Upload, MapPin } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers at Badra Properties — Build a Career in Premium Real Estate" },
      { name: "description", content: "Join Badra Properties and grow a career in real estate sales, business development and property advisory. Ambitious people, trusted brand." },
      { property: "og:title", content: "Careers at Badra Properties" },
      { property: "og:description", content: "Open roles in real estate sales and business development." },
    ],
  }),
  component: CareersPage,
});

const benefits = [
  { icon: TrendingUp, title: "Growth Opportunities", desc: "Defined career paths in advisory, sales and leadership." },
  { icon: Users, title: "Trusted Network", desc: "Work alongside seasoned advisors and top builders." },
  { icon: Sparkles, title: "Premium Brand", desc: "Represent a name buyers and developers respect." },
  { icon: Briefcase, title: "Performance Rewards", desc: "Industry-leading incentives tied to outcomes." },
];

const jobs = [
  { title: "Senior Property Advisor", type: "Full-time", location: "Bengaluru", dept: "Real Estate Sales" },
  { title: "Business Development Manager", type: "Full-time", location: "Bengaluru / Hyderabad", dept: "Business Development" },
  { title: "Land Acquisitions Executive", type: "Full-time", location: "Bengaluru", dept: "Acquisitions" },
  { title: "Client Relationship Associate", type: "Full-time", location: "Bengaluru", dept: "Client Advisory" },
];

function CareersPage() {
  const [file, setFile] = useState<string | null>(null);
  return (
    <SiteLayout>
      <section className="bg-navy-deep text-white py-24">
        <div className="mx-auto max-w-5xl container-px text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">Careers</span>
          <h1 className="mt-5 text-4xl md:text-5xl font-semibold leading-tight">Build a career in premium real estate</h1>
          <p className="mt-6 text-white/75 leading-relaxed max-w-2xl mx-auto">
            Ambitious, trustworthy professionals shaping how India invests in property. Grow with a brand built on transparency.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl container-px">
          <SectionHeader eyebrow="Why Work With Us" title="A workplace built for ambitious professionals" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-2xl bg-card border border-border p-7 hover-lift">
                <div className="h-12 w-12 rounded-xl bg-gold-soft flex items-center justify-center">
                  <b.icon className="h-5 w-5 text-navy-deep" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-foreground">{b.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-secondary/40">
        <div className="mx-auto max-w-7xl container-px">
          <SectionHeader eyebrow="Open Roles" title="Current opportunities" description="Real estate sales, business development and advisory roles." />
          <div className="mt-12 grid gap-4">
            {jobs.map((j) => (
              <div key={j.title} className="rounded-2xl bg-card border border-border p-6 md:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 hover-lift">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-gold font-semibold">{j.dept}</p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">{j.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-gold" /> {j.location}</span>
                    <span>•</span>
                    <span>{j.type}</span>
                  </p>
                </div>
                <a href="#apply" className="inline-flex justify-center rounded-full bg-navy text-primary-foreground px-5 py-2.5 text-sm font-medium hover:bg-navy-deep transition">
                  Apply Now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="py-24">
        <div className="mx-auto max-w-3xl container-px">
          <SectionHeader eyebrow="Join Our Team" title="Send us your application" description="Tell us a bit about yourself and upload your resume." />
          <form onSubmit={(e) => e.preventDefault()} className="mt-12 grid gap-5">
            <div className="grid gap-5 md:grid-cols-2">
              <Input label="Full Name" />
              <Input label="Email" type="email" />
              <Input label="Phone" />
              <Input label="Role of Interest" />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Brief Introduction</label>
              <textarea rows={4} className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" />
            </div>
            <label className="flex items-center justify-between gap-4 rounded-lg border border-dashed border-border bg-secondary/40 p-5 cursor-pointer hover:border-gold transition">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg gradient-gold flex items-center justify-center"><Upload className="h-4 w-4 text-navy-deep" /></div>
                <div>
                  <p className="text-sm font-medium text-foreground">Upload Resume</p>
                  <p className="text-xs text-muted-foreground">{file ?? "PDF or DOCX, up to 5 MB"}</p>
                </div>
              </div>
              <span className="text-xs uppercase tracking-wider text-gold font-semibold">Browse</span>
              <input type="file" className="hidden" onChange={(e) => setFile(e.target.files?.[0]?.name ?? null)} />
            </label>
            <button className="mt-2 inline-flex items-center justify-center rounded-full bg-navy text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-navy-deep transition self-start">
              Submit Application
            </button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}

function Input({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
      <input type={type} className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" />
    </div>
  );
}
