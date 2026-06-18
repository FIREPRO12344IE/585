import { createFileRoute } from "@tanstack/react-router";
import { Star, Quote } from "lucide-react";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Customer Reviews — Ian Shammon Lincoln" },
      {
        name: "description",
        content:
          "Read genuine reviews from Ian Shammon customers across Lincoln and Lincolnshire. 4.9/5 from 200+ reviews.",
      },
      { property: "og:title", content: "Customer Reviews — Ian Shammon Lincoln" },
      {
        property: "og:description",
        content: "Genuine reviews from Lincoln drivers. Family-run since 1963.",
      },
    ],
  }),
  component: ReviewsPage,
});

const REVIEWS = [
  {
    name: "Emma R.",
    car: "Ford Fiesta",
    text: "Bought a lovely Fiesta from Ian. No pressure, fair price, and he sorted a small issue after sale without question. Will be back.",
  },
  {
    name: "Mark S.",
    car: "Nissan Juke",
    text: "Family have used Ian Shammon for three generations. Honest dealer, great cars, that's why we keep coming back.",
  },
  {
    name: "Priya N.",
    car: "SEAT Leon",
    text: "Best car-buying experience I've had. Part-ex valuation was generous and the finance was sorted in under an hour.",
  },
  {
    name: "David W.",
    car: "Toyota Aygo X",
    text: "Smooth from start to finish. The car was prepped beautifully and Ian even delivered it to my door. Highly recommend.",
  },
  {
    name: "Sarah J.",
    car: "Mini Cooper",
    text: "Lovely little convertible bought from Ian. Genuine, transparent and not a pushy salesman in sight. Five stars.",
  },
  {
    name: "Tom H.",
    car: "Suzuki Swift",
    text: "Service was first class. Service history all checked, MOT done, and a year's warranty included. Great value.",
  },
  {
    name: "Linda P.",
    car: "Renault Captur",
    text: "Lovely family run business. Made me feel comfortable as a single buyer. Brilliant car and brilliant service.",
  },
  {
    name: "James K.",
    car: "Lexus NX",
    text: "Top quality used car at a sensible price. Ian knows his stock inside-out and won't sell you anything dodgy.",
  },
  {
    name: "Becky M.",
    car: "Nissan Micra",
    text: "Fourth car from Ian Shammon. Wouldn't go anywhere else in Lincoln. Always fair, always honest.",
  },
];

function ReviewsPage() {
  return (
    <div>
      <section className="gradient-hero py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider mb-6">
            Customer Reviews
          </span>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight mb-4">
            What our customers say
          </h1>
          <div className="flex justify-center gap-1 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-6 fill-warning text-warning" />
            ))}
          </div>
          <p className="text-muted-foreground">
            4.9 out of 5 from over 200 verified reviews · Family-run since 1963
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              className="relative rounded-2xl bg-card border border-border p-6 shadow-soft hover:shadow-lifted transition-shadow"
            >
              <Quote className="absolute top-4 right-4 size-8 text-primary/15" />
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-warning text-warning" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-foreground/90 mb-5">"{r.text}"</p>
              <div className="border-t border-border pt-4">
                <div className="font-display font-bold text-sm">{r.name}</div>
                <div className="text-xs text-muted-foreground">Purchased: {r.car}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary-deep text-primary-foreground py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight mb-4">
            Leave us a review
          </h2>
          <p className="opacity-90 mb-6">
            Bought a car from us recently? We'd love to hear your feedback. Email us or pop into the
            showroom.
          </p>
          <a
            href="mailto:ianshammon@btconnect.com"
            className="inline-block px-6 py-3 rounded-full bg-white text-primary font-semibold"
          >
            ianshammon@btconnect.com
          </a>
        </div>
      </section>
    </div>
  );
}
