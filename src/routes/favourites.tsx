import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { useFavourites } from "@/lib/favourites";
import { VEHICLES } from "@/data/vehicles";
import { VehicleCard } from "@/components/VehicleCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/favourites")({
  head: () => ({
    meta: [
      { title: "My Favourites — Ian Shammon" },
      {
        name: "description",
        content:
          "Your saved used cars from Ian Shammon. Keep track of the vehicles you're interested in and come back to them any time.",
      },
      { property: "og:title", content: "My Favourites — Ian Shammon" },
      {
        property: "og:description",
        content: "Your shortlist of saved used cars at Ian Shammon, Lincoln.",
      },
      { property: "og:url", content: "https://drive-love-deals.lovable.app/favourites" },
    ],
    links: [{ rel: "canonical", href: "https://drive-love-deals.lovable.app/favourites" }],
  }),
  component: FavouritesPage,
});

function FavouritesPage() {
  const { ids } = useFavourites();
  const vehicles = VEHICLES.filter((v) => ids.includes(v.id));

  return (
    <div className="mx-auto max-w-7xl px-6 py-12">
      <div className="flex items-center gap-3 mb-2">
        <div className="size-10 rounded-xl bg-primary-soft text-primary grid place-items-center">
          <Heart className="size-5" />
        </div>
        <h1 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight">
          My favourites
        </h1>
      </div>
      <p className="text-muted-foreground mb-8">
        {vehicles.length} saved vehicle{vehicles.length === 1 ? "" : "s"}
      </p>

      {vehicles.length === 0 ? (
        <div className="bg-card border border-border rounded-2xl p-12 text-center">
          <p className="font-display font-bold text-xl mb-2">No favourites yet</p>
          <p className="text-muted-foreground text-sm mb-5">
            Tap the heart icon on any vehicle to save it here.
          </p>
          <Link to="/vehicles">
            <Button>Browse vehicles</Button>
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((v) => (
            <VehicleCard key={v.id} vehicle={v} />
          ))}
        </div>
      )}
    </div>
  );
}
