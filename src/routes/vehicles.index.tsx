import { createFileRoute, Link } from "@tanstack/react-router";
import { useId, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { VehicleCard } from "@/components/VehicleCard";
import { FUELS, MAKES, TRANSMISSIONS, VEHICLES } from "@/data/vehicles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type SearchParams = {
  make?: string;
  fuel?: string;
  transmission?: string;
  maxPrice?: string;
  minYear?: string;
  maxMileage?: string;
  q?: string;
  sort?: string;
  page?: string;
};

const PAGE_SIZE = 9;

export const Route = createFileRoute("/vehicles/")({
  head: () => ({
    meta: [
      { title: "Used Cars for Sale in Lincoln — Ian Shammon" },
      {
        name: "description",
        content:
          "Browse all used cars for sale at Ian Shammon in Lincoln. Filter by make, model, price, fuel and more.",
      },
      { property: "og:title", content: "Used Cars for Sale in Lincoln — Ian Shammon" },
      {
        property: "og:description",
        content:
          "Quality used cars in Lincoln, Lincolnshire. Filter by make, price, fuel and mileage to find your next vehicle.",
      },
      { property: "og:url", content: "https://drive-love-deals.lovable.app/vehicles" },
    ],
    links: [{ rel: "canonical", href: "https://drive-love-deals.lovable.app/vehicles" }],
  }),
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    make: typeof search.make === "string" ? search.make : undefined,
    fuel: typeof search.fuel === "string" ? search.fuel : undefined,
    transmission: typeof search.transmission === "string" ? search.transmission : undefined,
    maxPrice: typeof search.maxPrice === "string" ? search.maxPrice : undefined,
    minYear: typeof search.minYear === "string" ? search.minYear : undefined,
    maxMileage: typeof search.maxMileage === "string" ? search.maxMileage : undefined,
    q: typeof search.q === "string" ? search.q : undefined,
    sort: typeof search.sort === "string" ? search.sort : undefined,
    page: typeof search.page === "string" ? search.page : undefined,
  }),
  component: VehiclesPage,
});

function VehiclesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const keywordId = useId();
  const sortId = useId();

  const update = (patch: Partial<SearchParams>) => {
    navigate({ search: (prev: SearchParams) => ({ ...prev, ...patch, page: undefined }) });
  };

  const filtered = useMemo(() => {
    let list = [...VEHICLES];
    if (search.make) list = list.filter((v) => v.make === search.make);
    if (search.fuel) list = list.filter((v) => v.fuel === search.fuel);
    if (search.transmission) list = list.filter((v) => v.transmission === search.transmission);
    if (search.maxPrice) list = list.filter((v) => v.price <= Number(search.maxPrice));
    if (search.minYear) list = list.filter((v) => v.year >= Number(search.minYear));
    if (search.maxMileage) list = list.filter((v) => v.mileage <= Number(search.maxMileage));
    if (search.q) {
      const q = search.q.toLowerCase();
      list = list.filter((v) =>
        `${v.make} ${v.model} ${v.variant} ${v.colour}`.toLowerCase().includes(q),
      );
    }
    switch (search.sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "year-desc":
        list.sort((a, b) => b.year - a.year);
        break;
      case "mileage-asc":
        list.sort((a, b) => a.mileage - b.mileage);
        break;
      case "newest":
      default:
        list.sort((a, b) => b.addedDate.localeCompare(a.addedDate));
    }
    return list;
  }, [search]);

  const page = Number(search.page ?? 1);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-10">
      <header className="mb-8">
        <h1 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight">
          Used cars for sale in Lincoln
        </h1>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Ian Shammon is a used car dealer based in Lincoln, Lincolnshire. {filtered.length} vehicle
          {filtered.length === 1 ? "" : "s"} matching your search.
        </p>
      </header>

      <div className="lg:grid lg:grid-cols-[280px_1fr] gap-8">
        <aside
          className={`${filtersOpen ? "block" : "hidden lg:block"} bg-card border border-border rounded-2xl p-5 h-fit lg:sticky lg:top-28`}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-lg">Filters</h2>
            <button
              onClick={() => navigate({ search: {} })}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Reset
            </button>
          </div>
          <div className="space-y-5">
            <FilterField id={keywordId} label="Keyword">
              <div className="relative">
                <Search className="size-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id={keywordId}
                  value={search.q ?? ""}
                  onChange={(e) => update({ q: e.target.value || undefined })}
                  placeholder="e.g. Lexus"
                  className="pl-9"
                />
              </div>
            </FilterField>
            <FilterSelect
              label="Make"
              value={search.make ?? ""}
              onChange={(v) => update({ make: v || undefined })}
              options={["Any make", ...MAKES]}
            />
            <FilterSelect
              label="Fuel type"
              value={search.fuel ?? ""}
              onChange={(v) => update({ fuel: v || undefined })}
              options={["Any fuel", ...FUELS]}
            />
            <FilterSelect
              label="Transmission"
              value={search.transmission ?? ""}
              onChange={(v) => update({ transmission: v || undefined })}
              options={["Any", ...TRANSMISSIONS]}
            />
            <FilterSelect
              label="Max price"
              value={search.maxPrice ?? ""}
              onChange={(v) => update({ maxPrice: v || undefined })}
              options={["No limit", "5000", "10000", "15000", "20000"]}
              format={(o) => (o === "No limit" ? o : `£${Number(o).toLocaleString()}`)}
            />
            <FilterSelect
              label="Min year"
              value={search.minYear ?? ""}
              onChange={(v) => update({ minYear: v || undefined })}
              options={["Any year", "2018", "2019", "2020", "2021"]}
            />
            <FilterSelect
              label="Max mileage"
              value={search.maxMileage ?? ""}
              onChange={(v) => update({ maxMileage: v || undefined })}
              options={["No limit", "30000", "50000", "70000"]}
              format={(o) => (o === "No limit" ? o : `${Number(o).toLocaleString()} mi`)}
            />
          </div>
        </aside>

        <div>
          <div className="flex items-center justify-between mb-5 gap-3">
            <Button
              variant="outline"
              className="lg:hidden"
              onClick={() => setFiltersOpen((o) => !o)}
            >
              <SlidersHorizontal className="size-4 mr-2" /> Filters
            </Button>
            <p className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{paged.length}</span> of{" "}
              <span className="font-semibold text-foreground">{filtered.length}</span>
            </p>
            <div className="flex items-center gap-2 text-sm">
              <label htmlFor={sortId} className="text-muted-foreground hidden sm:inline">
                Sort:
              </label>
              <select
                id={sortId}
                value={search.sort ?? "newest"}
                onChange={(e) => update({ sort: e.target.value })}
                className="bg-card border border-border rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="newest">Newest first</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="year-desc">Year: newest</option>
                <option value="mileage-asc">Mileage: lowest</option>
              </select>
            </div>
          </div>

          {paged.length === 0 ? (
            <div className="bg-card border border-border rounded-2xl p-12 text-center">
              <p className="font-display font-bold text-xl mb-2">No vehicles match</p>
              <p className="text-muted-foreground text-sm mb-5">Try adjusting your filters.</p>
              <Button onClick={() => navigate({ search: {} })}>Reset filters</Button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {paged.map((v) => (
                <VehicleCard key={v.id} vehicle={v} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex justify-center gap-1 mt-10">
              {Array.from({ length: totalPages }).map((_, i) => (
                <Link
                  key={i}
                  to="/vehicles"
                  search={(prev: SearchParams) => ({ ...prev, page: String(i + 1) })}
                  className={`size-10 grid place-items-center rounded-lg text-sm font-semibold border transition-colors ${page === i + 1 ? "bg-primary text-primary-foreground border-primary" : "border-border hover:border-primary hover:text-primary"}`}
                >
                  {i + 1}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterField({ id, label, children }: { id?: string; label: string; children: ReactNode }) {
  return (
    <div>
      <label
        htmlFor={id}
        className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block mb-1.5"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  format,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  format?: (o: string) => string;
}) {
  const id = useId();
  return (
    <FilterField id={id} label={label}>
      <select
        id={id}
        value={value || options[0]}
        onChange={(e) => onChange(e.target.value === options[0] ? "" : e.target.value)}
        className="w-full bg-card border border-border rounded-lg px-3 py-2.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {format ? format(o) : o}
          </option>
        ))}
      </select>
    </FilterField>
  );
}
