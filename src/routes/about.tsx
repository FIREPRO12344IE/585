import { createFileRoute, Link } from "@tanstack/react-router";
import { Award, Heart, Users, Handshake, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroCar from "@/assets/hero-car.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Ian Shammon — Family Run Lincoln Car Dealer Since 1963" },
      {
        name: "description",
        content:
          "Ian Shammon is a family-run car dealership in Lincoln, selling quality used cars since 1963 — over 62 years of trusted service.",
      },
      {
        property: "og:title",
        content: "About Ian Shammon — Family Run Lincoln Car Dealer Since 1963",
      },
      {
        property: "og:description",
        content:
          "Three generations of the Shammon family selling quality used cars in Lincoln. AA Cars Standards approved.",
      },
      { property: "og:url", content: "https://drive-love-deals.lovable.app/about" },
    ],
    links: [{ rel: "canonical", href: "https://drive-love-deals.lovable.app/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div>
      <section className="gradient-hero py-16">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider mb-4">
            <Award className="size-3.5" /> Established 1963
          </span>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight text-balance">
            Three generations of quality cars in Lincoln
          </h1>
          <p className="text-lg text-muted-foreground mt-5 max-w-2xl mx-auto text-pretty">
            A family-run business with one promise — to sell good cars to good people, at fair
            prices, with honest advice.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 grid lg:grid-cols-2 gap-12 items-center">
        <img
          src={heroCar}
          alt="Ian Shammon showroom"
          className="rounded-3xl shadow-lifted aspect-[4/3] object-cover w-full"
        />
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Our story
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight mt-2 mb-5">
            62 years and still going strong
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Founded in 1963 on Boultham Park Road, Ian Shammon started as a small one-man
              operation with a passion for cars and a commitment to fair dealing. Six decades later
              we're still on the same street, still family-run, and still doing things the right
              way.
            </p>
            <p>
              We've sold cars to three generations of Lincolnshire families. Many of our customers
              come back time and time again — not because we're the biggest, but because we're
              honest.
            </p>
            <p>
              As an AA Cars Standards approved dealer, every vehicle we sell is independently
              inspected and meets the highest industry standards. Combined with our own checks and a
              12-month warranty as standard, you can buy with complete confidence.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Our values
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight mt-2">
              What makes us different
            </h2>
          </div>
          <div className="grid md:grid-cols-4 gap-5">
            {[
              {
                i: Heart,
                t: "Family run",
                d: "Three generations of the Shammon family running the same business.",
              },
              {
                i: Handshake,
                t: "No pressure",
                d: "We never push a sale. Buy when you're ready, not before.",
              },
              {
                i: Award,
                t: "AA approved",
                d: "Every car independently inspected to AA Cars Standards.",
              },
              {
                i: Users,
                t: "Local trust",
                d: "Generations of Lincolnshire customers come back to us.",
              },
            ].map((v) => (
              <div key={v.t} className="bg-card rounded-2xl p-6 border border-border">
                <div className="size-12 rounded-xl bg-primary-soft text-primary grid place-items-center mb-4">
                  <v.i className="size-5" />
                </div>
                <h3 className="font-display font-bold text-lg mb-1">{v.t}</h3>
                <p className="text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Our journey
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight mt-2">
            Six decades of service
          </h2>
        </div>
        <div className="max-w-3xl mx-auto space-y-6">
          {[
            {
              year: "1963",
              t: "The beginning",
              d: "Ian Shammon opens his first dealership on Boultham Park Road, Lincoln.",
            },
            {
              year: "1985",
              t: "A second generation joins",
              d: "The business expands and the next generation of the family joins the team.",
            },
            {
              year: "2010",
              t: "AA Cars Standards approved",
              d: "We become an approved AA Cars Standards dealer, formalising our commitment to quality.",
            },
            {
              year: "Today",
              t: "Still going strong",
              d: "Family-run, AA approved, and still selling quality cars at honest prices.",
            },
          ].map((e, i, arr) => (
            <div key={e.year} className="flex gap-5">
              <div className="flex flex-col items-center">
                <div className="size-12 rounded-full gradient-purple text-primary-foreground grid place-items-center font-display font-bold text-sm shrink-0">
                  {e.year}
                </div>
                {i < arr.length - 1 && <div className="w-px flex-1 bg-border my-2" />}
              </div>
              <div className="pt-2 pb-6">
                <h3 className="font-display font-bold text-lg mb-1">{e.t}</h3>
                <p className="text-muted-foreground">{e.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-3xl gradient-purple text-primary-foreground p-12 text-center shadow-lifted">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-3">
            Come and say hello
          </h2>
          <p className="opacity-90 mb-6">Pop in for a coffee at 73 Boultham Park Road, Lincoln.</p>
          <Link to="/vehicles">
            <Button size="lg" variant="secondary" className="font-semibold">
              Browse our vehicles <ArrowRight className="size-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
