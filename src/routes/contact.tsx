import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock, Facebook, Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Ian Shammon — Used Cars Lincoln" },
      {
        name: "description",
        content:
          "Get in touch with Ian Shammon used car dealer in Lincoln. Call 01522 536 258, email or visit our showroom at 73 Boultham Park Road, LN6 7SB.",
      },
      { property: "og:title", content: "Contact Ian Shammon — Used Cars Lincoln" },
      {
        property: "og:description",
        content:
          "Call, email, or visit our Lincoln showroom at 73 Boultham Park Road, LN6 7SB. Open Mon–Sat.",
      },
      { property: "og:url", content: "https://drive-love-deals.lovable.app/contact" },
    ],
    links: [{ rel: "canonical", href: "https://drive-love-deals.lovable.app/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div>
      <Toaster />
      <section className="gradient-hero py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight">
            Get in touch
          </h1>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Whether you have a question about a vehicle, want to discuss finance, or fancy a coffee,
            we'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14 grid lg:grid-cols-[1fr_1.2fr] gap-10">
        <div className="space-y-5">
          <ContactCard
            icon={Phone}
            title="Phone"
            lines={[
              <a key="t" href="tel:01522536258" className="text-primary font-bold text-xl">
                01522 536 258
              </a>,
              "Mon–Fri 08:30–16:30, Sat 08:30–14:30",
            ]}
          />
          <ContactCard
            icon={Mail}
            title="Email"
            lines={[
              <a
                key="e"
                href="mailto:ianshammon@btconnect.com"
                className="text-primary font-bold break-all"
              >
                ianshammon@btconnect.com
              </a>,
              "We respond within one working day",
            ]}
          />
          <ContactCard
            icon={MapPin}
            title="Visit us"
            lines={["73 Boultham Park Road", "Lincoln, Lincolnshire", "LN6 7SB"]}
          />
          <ContactCard
            icon={Clock}
            title="Opening hours"
            lines={[
              <div key="h" className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Mon–Fri</span>
                  <span className="font-semibold">08:30 – 16:30</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-semibold">08:30 – 14:30</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-muted-foreground">Closed</span>
                </div>
              </div>,
            ]}
          />
          <div className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4">
            <span className="text-sm font-semibold">Follow us:</span>
            <a
              href="https://facebook.com"
              aria-label="Facebook"
              className="size-10 grid place-items-center rounded-full bg-primary-soft text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Facebook className="size-4" />
            </a>
            <a
              href="https://instagram.com"
              aria-label="Instagram"
              className="size-10 grid place-items-center rounded-full bg-primary-soft text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <Instagram className="size-4" />
            </a>
          </div>
        </div>

        <div className="bg-card border border-border rounded-3xl p-6 md:p-8 shadow-card">
          <h2 className="font-display font-extrabold text-2xl mb-1">Send us a message</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Fill out the form and we'll get back to you.
          </p>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Message sent — we'll be in touch shortly.");
              (e.target as HTMLFormElement).reset();
            }}
          >
            <div className="grid sm:grid-cols-2 gap-3">
              <Field placeholder="First name" required />
              <Field placeholder="Last name" required />
            </div>
            <Field type="email" placeholder="Email" required />
            <Field type="tel" placeholder="Phone" required />
            <Field placeholder="Subject" />
            <textarea
              placeholder="Your message"
              rows={6}
              required
              className="w-full bg-secondary/60 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
            <Button
              type="submit"
              size="lg"
              className="w-full gradient-purple text-primary-foreground font-semibold shadow-glow"
            >
              Send message
            </Button>
          </form>
        </div>
      </section>

      {/* Map */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-3xl overflow-hidden border border-border shadow-card aspect-[16/7]">
          <iframe
            title="Ian Shammon location"
            src="https://www.google.com/maps?q=73+Boultham+Park+Road,+Lincoln+LN6+7SB&output=embed"
            className="size-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
}

function ContactCard({
  icon: Icon,
  title,
  lines,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  lines: React.ReactNode[];
}) {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 flex gap-4">
      <div className="size-12 rounded-xl bg-primary-soft text-primary grid place-items-center shrink-0">
        <Icon className="size-5" />
      </div>
      <div className="min-w-0">
        <h3 className="font-display font-bold text-lg mb-1">{title}</h3>
        <div className="text-sm text-muted-foreground space-y-1">
          {lines.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full bg-secondary/60 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
    />
  );
}
