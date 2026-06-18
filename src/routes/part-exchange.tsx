import { createFileRoute } from "@tanstack/react-router";
import { Handshake, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/part-exchange")({
  head: () => ({
    meta: [
      { title: "Part Exchange — Ian Shammon Lincoln" },
      {
        name: "description",
        content:
          "Part exchange your car at Ian Shammon. Get a fair, honest valuation in minutes — outstanding finance settled, paperwork handled.",
      },
      { property: "og:title", content: "Part Exchange Your Car — Ian Shammon Lincoln" },
      {
        property: "og:description",
        content:
          "Honest part-exchange valuations in minutes. We settle outstanding finance and handle the paperwork.",
      },
      { property: "og:url", content: "https://drive-love-deals.lovable.app/part-exchange" },
    ],
    links: [{ rel: "canonical", href: "https://drive-love-deals.lovable.app/part-exchange" }],
  }),
  component: PartExPage,
});

function PartExPage() {
  return (
    <div>
      <Toaster />
      <section className="gradient-hero py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider mb-4">
            <Handshake className="size-3.5" /> Part Exchange
          </div>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight">
            Trade in your car for a fair price
          </h1>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Tell us about your vehicle and we'll give you an honest valuation — no pressure, no
            hidden fees.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-14 grid md:grid-cols-2 gap-8">
        <div>
          <h2 className="font-display font-extrabold text-2xl mb-4">Why part exchange with us?</h2>
          <ul className="space-y-3">
            {[
              "Fair, market-based valuations",
              "Settle outstanding finance",
              "No obligation to buy from us",
              "We handle all the paperwork",
              "Same-day decisions",
            ].map((b) => (
              <li key={b} className="flex items-center gap-3 text-sm">
                <span className="size-6 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0">
                  <Check className="size-3.5" />
                </span>
                {b}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
          <h2 className="font-display font-extrabold text-xl mb-4">Get your valuation</h2>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Valuation request received — we'll be in touch shortly.");
            }}
          >
            <Field
              placeholder="Vehicle registration (e.g. AB12 CDE)"
              required
              className="uppercase tracking-widest font-bold"
            />
            <Field placeholder="Mileage" type="number" required />
            <div className="grid grid-cols-2 gap-3">
              <Field placeholder="Your name" required />
              <Field placeholder="Phone" type="tel" required />
            </div>
            <Field placeholder="Email" type="email" required />
            <textarea
              placeholder="Anything we should know? (service history, condition)"
              rows={3}
              className="w-full bg-secondary/60 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button
              type="submit"
              size="lg"
              className="w-full gradient-purple text-primary-foreground font-semibold shadow-glow"
            >
              Get valuation
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}

function Field({ className = "", ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full bg-secondary/60 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary ${className}`}
    />
  );
}
