import { Link, useNavigate } from "@tanstack/react-router";
import type { KeyboardEvent, MouseEvent } from "react";
import { Heart, GitCompareArrows, Gauge, Fuel, Cog, Calendar } from "lucide-react";
import { Vehicle } from "@/data/vehicles";
import { useFavourites, useCompare } from "@/lib/favourites";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<Vehicle["status"], string> = {
  available: "bg-success text-success-foreground",
  reserved: "bg-warning text-warning-foreground",
  sold: "bg-destructive text-destructive-foreground",
};

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const navigate = useNavigate();
  const { has: isFav, toggle: toggleFav } = useFavourites();
  const { has: isCmp, toggle: toggleCmp } = useCompare();

  const openVehicle = () => {
    navigate({ to: "/vehicles/$slug", params: { slug: vehicle.slug } });
  };

  const handleCardClick = (event: MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a, button")) return;
    openVehicle();
  };

  const handleCardKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    if ((event.target as HTMLElement).closest("a, button")) return;
    event.preventDefault();
    openVehicle();
  };

  return (
    <article
      role="link"
      tabIndex={0}
      aria-label={`Open ${vehicle.year} ${vehicle.make} ${vehicle.model} details`}
      onClick={handleCardClick}
      onKeyDown={handleCardKeyDown}
      className="group bg-card rounded-2xl border border-border overflow-hidden shadow-soft hover:shadow-lifted transition-all duration-300 hover:-translate-y-1 flex flex-col cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
    >
      <Link
        to="/vehicles/$slug"
        params={{ slug: vehicle.slug }}
        className="block relative aspect-[4/3] overflow-hidden bg-muted"
      >
        <img
          src={vehicle.image}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          width={1024}
          height={768}
        />
        <span
          className={cn(
            "absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
            STATUS_STYLES[vehicle.status],
          )}
        >
          {vehicle.status}
        </span>
        <span className="absolute top-3 right-3 bg-background/95 backdrop-blur px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-foreground">
          {vehicle.plate} plate
        </span>
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="min-w-0">
            <h3 className="font-display font-bold text-lg leading-tight truncate group-hover:text-primary transition-colors">
              <Link to="/vehicles/$slug" params={{ slug: vehicle.slug }}>
                {vehicle.make} {vehicle.model}
              </Link>
            </h3>
            <p className="text-xs text-muted-foreground truncate">{vehicle.variant}</p>
          </div>
          <div className="text-right shrink-0">
            <div className="font-display font-extrabold text-xl text-primary">
              £{vehicle.price.toLocaleString()}
            </div>
            <div className="text-[10px] text-muted-foreground">
              From £{Math.round(vehicle.price * 0.022).toLocaleString()}/mo
            </div>
          </div>
        </div>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4">
          {vehicle.shortDescription}
        </p>

        <div className="grid grid-cols-2 gap-2 text-xs mt-auto pt-4 border-t border-border">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="size-3.5" /> {vehicle.year}
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Gauge className="size-3.5" /> {vehicle.mileage.toLocaleString()} mi
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Fuel className="size-3.5" /> {vehicle.fuel}
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Cog className="size-3.5" /> {vehicle.transmission}
          </span>
        </div>

        <div className="flex items-center gap-2 mt-4">
          <Link
            to="/vehicles/$slug"
            params={{ slug: vehicle.slug }}
            className="flex-1 text-center text-sm font-semibold px-4 py-2.5 rounded-lg gradient-purple text-primary-foreground hover:brightness-110 transition-all"
          >
            View Details
          </Link>
          <button
            onClick={(event) => {
              event.stopPropagation();
              toggleFav(vehicle.id);
            }}
            aria-label="Save to favourites"
            className={cn(
              "size-10 grid place-items-center rounded-lg border border-border hover:border-primary hover:text-primary transition-colors",
              isFav(vehicle.id) && "border-primary text-primary bg-primary-soft",
            )}
          >
            <Heart className={cn("size-4", isFav(vehicle.id) && "fill-current")} />
          </button>
          <button
            onClick={(event) => {
              event.stopPropagation();
              toggleCmp(vehicle.id);
            }}
            aria-label="Add to compare"
            className={cn(
              "size-10 grid place-items-center rounded-lg border border-border hover:border-primary hover:text-primary transition-colors",
              isCmp(vehicle.id) && "border-primary text-primary bg-primary-soft",
            )}
          >
            <GitCompareArrows className="size-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
