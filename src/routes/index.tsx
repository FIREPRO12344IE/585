import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Handshake,
  Wrench,
  Star,
  Phone,
  Calculator,
  Trophy,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { VehicleSearch } from "@/components/VehicleSearch";
import { Button } from "@/components/ui/button";
import showroomAsset from "@/assets/showroom.jpg.asset.json";
import awardAsset from "@/assets/award.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ian Shammon — Award-Winning Used Cars in Lincoln Since 1963" },
      {
        name: "description",
        content:
          "Browse quality used cars at Ian Shammon, Lincoln's family-run dealership since 1963. Winner of SME UK Transport Awards 2024 and AA Cars Standards approved.",
      },
      { property: "og:title", content: "Ian Shammon — Award-Winning Used Cars in Lincoln" },
      {
        property: "og:description",
        content:
          "Lincoln's trusted family-run dealer since 1963. Quality used cars, fair part-exchange, flexible finance from 9.9% APR.",
      },
      { property: "og:url", content: "https://drive-love-deals.lovable.app/" },
      { property: "og:image", content: showroomAsset.url },
      { name: "twitter:image", content: showroomAsset.url },
    ],
    links: [{ rel: "canonical", href: "https://drive-love-deals.lovable.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AutomotiveBusiness",
          name: "Ian Shammon",
          description: "Family-run used car dealership in Lincoln, Lincolnshire. Established 1963.",
          url: "https://drive-love-deals.lovable.app/",
          telephone: "+44 1522 536258",
          email: "ianshammon@btconnect.com",
          priceRange: "££",
          image: showroomAsset.url,
          address: {
            "@type": "PostalAddress",
            streetAddress: "73 Boultham Park Road",
            addressLocality: "Lincoln",
            addressRegion: "Lincolnshire",
            postalCode: "LN6 7SB",
            addressCountry: "GB",
          },
          openingHoursSpecification: [
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: "08:30",
              closes: "16:30",
            },
            {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: "Saturday",
              opens: "08:30",
              closes: "14:30",
            },
          ],
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "200",
          },
        }),
      },
    ],
  }),
  component: HomePage,
});

const OPENING_HOURS = [
  ["Monday", "08:30 – 16:30"],
  ["Tuesday", "08:30 – 16:30"],
  ["Wednesday", "08:30 – 16:30"],
  ["Thursday", "08:30 – 16:30"],
  ["Friday", "08:30 – 16:30"],
  ["Saturday", "08:30 – 14:30"],
  ["Sunday", "Closed"],
];

function HomePage() {
  return (
    <div>
      {/* HERO with showroom image */}
      <section className="relative gradient-hero overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,oklch(0.92_0.08_295/0.6),transparent_60%)]" />
        <div className="relative mx-auto max-w-7xl px-6 pt-12 md:pt-20 pb-32 md:pb-44">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider mb-6">
                <Award className="size-3.5" /> Established 1963 · 62 years in Lincoln
              </span>
              <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-[0.95] tracking-tight text-balance mb-6">
                Quality used cars,
                <span className="block bg-gradient-to-r from-primary to-primary-deep bg-clip-text text-transparent">
                  honestly priced.
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed mb-8 text-pretty">
                Family-run dealership selling quality used cars in Lincoln for over six decades.
                Award-winning, AA Cars Standards approved, and committed to transparent, no-pressure
                service.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://ianshammon.co.uk/vehicles/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    size="lg"
                    className="gradient-purple text-primary-foreground shadow-glow font-semibold h-12 px-6"
                  >
                    Browse all vehicles <ArrowRight className="size-4 ml-2" />
                  </Button>
                </a>
                <a
                  href="https://ianshammon.co.uk/finance"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" variant="outline" className="h-12 px-6 font-semibold border-2">
                    <Calculator className="size-4 mr-2" /> Finance Calculator
                  </Button>
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 relative">
              <div className="absolute -inset-8 bg-gradient-to-tr from-primary/25 to-transparent blur-3xl" />
              <img
                src={showroomAsset.url}
                alt="Ian Shammon showroom on Boultham Park Road, Lincoln"
                className="relative rounded-3xl shadow-lifted aspect-[16/10] object-cover w-full"
                width={1600}
                height={1024}
              />
              <div className="absolute -bottom-6 -left-6 hidden md:block bg-card rounded-2xl shadow-lifted border border-border p-4 max-w-[220px]">
                <div className="flex items-center gap-2 mb-1">
                  <Trophy className="size-4 text-primary" />
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    Award winner
                  </span>
                </div>
                <p className="text-sm font-display font-bold leading-tight">
                  Best Local Second-Hand Car Dealership 2024 — Lincoln
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute left-0 right-0 -bottom-12 px-4">
          <div className="mx-auto max-w-6xl">
            <VehicleSearch />
          </div>
        </div>
      </section>

      <div className="h-16" />

      {/* TRUST STRIP */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: ShieldCheck, t: "AA Cars Standards", d: "Approved dealer" },
            { icon: Award, t: "62 Years", d: "Trusted in Lincoln" },
            { icon: Handshake, t: "Part Exchange", d: "Fair valuations" },
            { icon: Wrench, t: "Finance Available", d: "From 9.9% APR" },
          ].map((v) => (
            <div
              key={v.t}
              className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border"
            >
              <div className="size-11 rounded-xl bg-primary-soft grid place-items-center text-primary shrink-0">
                <v.icon className="size-5" />
              </div>
              <div className="min-w-0">
                <div className="font-display font-bold text-sm truncate">{v.t}</div>
                <div className="text-xs text-muted-foreground truncate">{v.d}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AWARD SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center bg-gradient-to-br from-primary-deep to-primary text-primary-foreground rounded-3xl p-8 md:p-12 shadow-lifted overflow-hidden">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-xs font-bold uppercase tracking-wider mb-5">
              <Trophy className="size-3.5" /> SME UK Transport Awards
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight mb-4">
              Winner of the UK Transport Awards 2024
            </h2>
            <p className="opacity-90 text-lg leading-relaxed mb-6">
              Ian Shammon Ltd is proud to be named{" "}
              <strong>Best Local Second-Hand Car Dealership 2024 — Lincoln</strong> by SME News. A
              reflection of six decades of honest service to Lincolnshire drivers.
            </p>
            <ul className="space-y-2 text-sm">
              {[
                "Recognised for outstanding customer service",
                "Trusted by three generations of local families",
                "AA Cars Standards approved dealer",
              ].map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <CheckCircle2 className="size-5 shrink-0 mt-0.5" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <img
              src={awardAsset.url}
              alt="SME UK Transport Awards 2024 — Ian Shammon Ltd"
              className="rounded-2xl w-full shadow-lifted"
            />
          </div>
        </div>
      </section>

      {/* OPENING HOURS + PAYMENT + AA */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Opening hours */}
          <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-soft">
            <div className="gradient-purple text-primary-foreground px-6 py-4 flex items-center gap-2">
              <Clock className="size-5" />
              <h3 className="font-display font-extrabold text-lg">Opening Hours</h3>
            </div>
            <div className="p-2">
              {OPENING_HOURS.map(([day, hours]) => (
                <div
                  key={day}
                  className="flex items-center justify-between px-4 py-2.5 border-b last:border-0 border-border/60"
                >
                  <span className="font-medium text-sm">{day}</span>
                  <span className="text-sm text-muted-foreground tabular-nums">{hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment + HPI */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft flex flex-col gap-6">
            <div>
              <h3 className="font-display font-extrabold text-lg mb-3">
                We accept all major payment methods
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                {["VISA", "Mastercard", "Maestro"].map((m) => (
                  <div
                    key={m}
                    className="px-4 py-2 rounded-lg bg-secondary border border-border font-display font-extrabold text-sm tracking-wide"
                  >
                    {m}
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-border pt-5">
              <h3 className="font-display font-extrabold text-lg mb-2">HPI checked</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We check every vehicle with <strong className="text-foreground">HPI</strong> for{" "}
                <strong className="text-foreground">
                  theft, insurance write-offs and outstanding finance
                </strong>{" "}
                — so you can buy with confidence.
              </p>
            </div>
          </div>

          {/* AA Cars */}
          <a
            href="https://ianshammon.co.uk/vehicles/"
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-warning text-foreground p-6 shadow-soft hover:shadow-lifted transition-all flex flex-col justify-between min-h-[260px] relative overflow-hidden"
            style={{
              background: "linear-gradient(135deg, oklch(0.92 0.18 92), oklch(0.88 0.22 88))",
            }}
          >
            <div className="flex items-center gap-3">
              <div className="px-3 py-2 rounded-md bg-foreground text-background font-display font-extrabold text-2xl tracking-tighter">
                AA
              </div>
              <span className="font-display font-extrabold text-2xl">Cars</span>
            </div>
            <div>
              <p className="font-display font-bold text-xl leading-tight mb-3">
                View our full stock on AA Cars
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all">
                Browse stock <ArrowRight className="size-4" />
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="bg-primary-deep text-primary-foreground py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest opacity-70">
              Customer reviews
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight mt-2">
              Trusted by Lincolnshire drivers
            </h2>
            <div className="flex justify-center gap-1 mt-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-5 fill-warning text-warning" />
              ))}
            </div>
            <p className="text-sm opacity-70 mt-2">4.9 out of 5 from over 200 reviews</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Emma R.",
                text: "Bought a lovely Fiesta from Ian. No pressure, fair price, and he sorted a small issue after sale without question. Will be back.",
              },
              {
                name: "Mark S.",
                text: "Family have used Ian Shammon for three generations. Honest dealer, great cars, that's why we keep coming back.",
              },
              {
                name: "Priya N.",
                text: "Best car-buying experience I've had. Part-ex valuation was generous and the finance was sorted in under an hour.",
              },
            ].map((r) => (
              <div key={r.name} className="bg-white/5 rounded-2xl p-6 backdrop-blur">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-warning text-warning" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed opacity-90 mb-4">"{r.text}"</p>
                <p className="text-xs font-bold uppercase tracking-wider opacity-70">{r.name}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/reviews">
              <Button size="lg" variant="secondary" className="font-semibold">
                Read all reviews <ArrowRight className="size-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-3xl gradient-purple text-primary-foreground p-12 md:p-16 text-center shadow-lifted overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,white/20,transparent_60%)] opacity-30" />
          <div className="relative">
            <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight mb-4">
              Visit our showroom in Lincoln
            </h2>
            <p className="opacity-90 text-lg max-w-xl mx-auto mb-8">
              73 Boultham Park Road, LN6 7SB. Open Monday to Saturday — pop in for a coffee and a
              no-pressure chat.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a href="tel:01522536258">
                <Button size="lg" variant="secondary" className="h-12 px-6 font-semibold">
                  <Phone className="size-4 mr-2" /> 01522 536 258
                </Button>
              </a>
              <Link to="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-6 font-semibold border-white/40 bg-transparent hover:bg-white/10 text-primary-foreground"
                >
                  Get directions
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
