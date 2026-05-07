import { useState } from "react";
import { Send } from "lucide-react";

export function InquiryForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => setSent(false), 4000);
      }}
      className={`grid gap-4 ${compact ? "" : "md:grid-cols-2"}`}
    >
      <Field label="Full Name" name="name" placeholder="Your name" />
      <Field label="Phone" name="phone" placeholder="+91 ..." />
      <Field label="Email" name="email" type="email" placeholder="you@example.com" className={compact ? "" : "md:col-span-2"} />
      <Field label="Property Interest" name="interest" placeholder="Plots, land, apartments..." className={compact ? "" : "md:col-span-2"} />
      <div className={compact ? "" : "md:col-span-2"}>
        <label className="block text-sm font-medium text-foreground mb-1.5">Message</label>
        <textarea
          rows={4}
          placeholder="Tell us about your investment goals..."
          className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
        />
      </div>
      <div className={compact ? "" : "md:col-span-2 flex items-center justify-between"}>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-navy text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-navy-deep transition-colors shadow-soft"
        >
          <Send className="h-4 w-4" /> Send Inquiry
        </button>
        {sent && <span className="text-sm text-gold">Thank you — we'll be in touch shortly.</span>}
      </div>
    </form>
  );
}

function Field({
  label, name, type = "text", placeholder, className = "",
}: { label: string; name: string; type?: string; placeholder?: string; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
      />
    </div>
  );
}
