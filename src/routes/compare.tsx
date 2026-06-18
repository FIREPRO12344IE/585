import { createFileRoute, Link } from "@tanstack/react-router";
import { GitCompareArrows, X } from "lucide-react";
import { useCompare } from "@/lib/favourites";
import { VEHICLES } from "@/data/vehicles";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/compare")({
  head: () => ({
    meta: [
      { title: "Compare Vehicles — Ian Shammon" },
      {
        name: "description",
        content:
          "Compare used cars side by side at Ian Shammon. View price, mileage, fuel, engine and full specs together to find the right vehicle.",
      },
      { property: "og:title", content: "Compare Vehicles — Ian Shammon" },
      {
        property: "og:description",
        content: "Side-by-side comparison of used cars at Ian Shammon, Lincoln.",
      },
      { property: "og:url", content: "https://drive-love-deals.lovable.app/compare" },
    ],
    links: [{ rel: "canonical", href: "https://drive-love-deals.lovable.app/compare" }],
  }),
  component: ComparePage,
});

const ROWS: Array<[string, (v: (typeof VEHICLES)[number]) => string]> = [
  ["Price", (v) => `£${v.price.toLocaleString()}`],
  ["Year", (v) => `${v.year} (${v.plate})`],
  ["Mileage", (v) => `${v.mileage.toLocaleString()} mi`],
  ["Fuel", (v) => v.fuel],
  ["Transmission", (v) => v.transmission],
  ["Engine", (v) => `${v.engineSize}cc`],
  ["MPG", (v) => `${v.mpg}`],
  ["Body", (v) => v.bodyStyle],
  ["Colour", (v) => v.colour],
  ["Doors", (v) => String(v.doors)],
  ["Road tax", (v) => `£${v.roadTax}/yr`],
  ["Status", (v) => v.status],
];

function ComparePage() {
  const { ids, toggle } = useCompare();
  const vehicles = VEHICLES.filter((v) => ids.includes(v.id));

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex items-center gap-3 mb-2">
        <div className="size-10 rounded-xl bg-primary-soft text-primary grid place-items-center">
          <GitCompareArrows className="size-5" />
        </div>
        <h1 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight">
          Compare vehicles
        </h1>
      </div>
      <p className="text-muted-foreground mb-8">
        {vehicles.length} vehicle{vehicles.length === 1 ? "" : "s"} side by side
      </p>

      {vehicles.length === 0 ? (
        <div className="bg-card border border-border rounded-2xl p-12 text-center">
          <p className="font-display font-bold text-xl mb-2">Nothing to compare yet</p>
          <p className="text-muted-foreground text-sm mb-5">
            Add up to 4 vehicles from any listing to compare them here.
          </p>
          <Link to="/vehicles">
            <Button>Browse vehicles</Button>
          </Link>
        </div>
      ) : (
        <div className="overflow-x-auto bg-card border border-border rounded-2xl">
          <table className="min-w-full">
            <thead>
              <tr>
                <th className="text-left text-xs uppercase font-bold tracking-wider text-muted-foreground p-4 sticky left-0 bg-card">
                  Spec
                </th>
                {vehicles.map((v) => (
                  <th key={v.id} className="text-left p-4 min-w-[220px] align-top">
                    <button
                      onClick={() => toggle(v.id)}
                      className="absolute mt-1 ml-[180px] size-7 rounded-full bg-secondary hover:bg-destructive hover:text-destructive-foreground grid place-items-center text-muted-foreground transition-colors"
                      aria-label="Remove"
                    >
                      <X className="size-3.5" />
                    </button>
                    <img
                      src={v.image}
                      alt=""
                      className="w-full aspect-[4/3] object-cover rounded-lg mb-3"
                    />
                    <Link
                      to="/vehicles/$slug"
                      params={{ slug: v.slug }}
                      className="font-display font-bold hover:text-primary block leading-tight"
                    >
                      {v.make} {v.model}
                    </Link>
                    <p className="text-xs text-muted-foreground mt-0.5">{v.variant}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, fn]) => (
                <tr key={label} className="border-t border-border">
                  <th className="text-left text-xs uppercase font-bold tracking-wider text-muted-foreground p-4 sticky left-0 bg-card">
                    {label}
                  </th>
                  {vehicles.map((v) => (
                    <td key={v.id} className="p-4 text-sm font-medium">
                      {fn(v)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
