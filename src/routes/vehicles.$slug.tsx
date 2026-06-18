import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  Phone,
  Heart,
  GitCompareArrows,
  Check,
  Calendar,
  Gauge,
  Fuel,
  Cog,
  Palette,
  DoorOpen,
  Zap,
  Receipt,
} from "lucide-react";
import { getVehicleBySlug } from "@/data/vehicles";
import { Button } from "@/components/ui/button";
import { useFavourites, useCompare } from "@/lib/favourites";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/vehicles/$slug")({
  loader: ({ params }) => {
    const vehicle = getVehicleBySlug(params.slug);
    if (!vehicle) throw notFound();
    return { vehicle };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          {
            title: `${loaderData.vehicle.year} ${loaderData.vehicle.make} ${loaderData.vehicle.model} — £${loaderData.vehicle.price.toLocaleString()} — Ian Shammon`,
          },
          { name: "description", content: loaderData.vehicle.description.slice(0, 160) },
          {
            property: "og:title",
            content: `${loaderData.vehicle.year} ${loaderData.vehicle.make} ${loaderData.vehicle.model}`,
          },
          {
            property: "og:description",
            content: `£${loaderData.vehicle.price.toLocaleString()} · ${loaderData.vehicle.mileage.toLocaleString()} miles · ${loaderData.vehicle.fuel}`,
          },
          { property: "og:type", content: "product" },
          {
            property: "og:url",
            content: `https://drive-love-deals.lovable.app/vehicles/${loaderData.vehicle.slug}`,
          },
          { property: "og:image", content: loaderData.vehicle.image },
          { name: "twitter:image", content: loaderData.vehicle.image },
        ]
      : [],
    links: loaderData
      ? [
          {
            rel: "canonical",
            href: `https://drive-love-deals.lovable.app/vehicles/${loaderData.vehicle.slug}`,
          },
        ]
      : [],
    scripts: loaderData
      ? [
          {
            type: "application/ld+json",
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              name: `${loaderData.vehicle.year} ${loaderData.vehicle.make} ${loaderData.vehicle.model}`,
              description: loaderData.vehicle.description.slice(0, 300),
              image: loaderData.vehicle.image,
              brand: { "@type": "Brand", name: loaderData.vehicle.make },
              offers: {
                "@type": "Offer",
                priceCurrency: "GBP",
                price: loaderData.vehicle.price,
                availability:
                  loaderData.vehicle.status === "available"
                    ? "https://schema.org/InStock"
                    : loaderData.vehicle.status === "reserved"
                      ? "https://schema.org/LimitedAvailability"
                      : "https://schema.org/SoldOut",
                url: `https://drive-love-deals.lovable.app/vehicles/${loaderData.vehicle.slug}`,
                seller: { "@type": "AutomotiveBusiness", name: "Ian Shammon" },
              },
            }),
          },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <h1 className="font-display font-extrabold text-4xl mb-3">Vehicle not found</h1>
      <p className="text-muted-foreground mb-6">This vehicle may have been sold.</p>
      <Link to="/vehicles">
        <Button>View all vehicles</Button>
      </Link>
    </div>
  ),
  errorComponent: ({ error, reset }) => (
    <div className="mx-auto max-w-3xl px-6 py-24 text-center">
      <p className="text-destructive mb-4">{error.message}</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  ),
  component: VehicleDetailPage,
});

function VehicleDetailPage() {
  const { vehicle } = Route.useLoaderData();
  const [activeImg, setActiveImg] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const { has: isFav, toggle: toggleFav } = useFavourites();
  const { has: isCmp, toggle: toggleCmp } = useCompare();
  const monthly = Math.round(vehicle.price * 0.022);

  const infoRows: Array<[string, string]> = [
    ["Mileage", vehicle.mileage.toLocaleString()],
    ["Colour", vehicle.colour.toUpperCase()],
    ["Transmission", vehicle.transmission],
    ["Fuel Type", vehicle.fuel],
    ["Body Style", vehicle.bodyStyle.toUpperCase()],
    ["First Registration Date", vehicle.firstRegDate],
    ["Engine Size", `${vehicle.engineSize.toLocaleString()}cc`],
    ["Doors", String(vehicle.doors)],
    ["Seats", "5"],
    ["Vehicle location", "Head office"],
  ];
  const techRows: Array<[string, string]> = [
    ["MPG (combined)", vehicle.mpg ? `${vehicle.mpg} mpg` : "—"],
    ["Road tax", `£${vehicle.roadTax}/yr`],
    ["Year / Plate", `${vehicle.year} (${vehicle.plate} plate)`],
    ["Variant", vehicle.variant],
  ];
  const standardFeatures = [
    "ABS",
    "Air Conditioning",
    "Alarm",
    "Alloy Wheels",
    "Electric Windows",
    "Adjustable Steering",
    "Bluetooth",
    "Four Wheel Drive",
    "Metallic Paint",
    "Parking Sensors",
    "Radio",
    "Satellite Navigation",
    "Traction Control",
  ];
  const featureList =
    vehicle.features.length >= 8
      ? vehicle.features
      : [...new Set([...vehicle.features, ...standardFeatures])];

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-8">
      <Toaster />
      <Link
        to="/vehicles"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary mb-6"
      >
        <ArrowLeft className="size-4" /> Back to all vehicles
      </Link>

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8">
        {/* Gallery */}
        <div>
          <div className="rounded-2xl overflow-hidden bg-card border border-border aspect-[4/3] mb-3">
            <img
              src={vehicle.gallery[activeImg]}
              alt={`${vehicle.make} ${vehicle.model}`}
              className="size-full object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-3">
            {vehicle.gallery.map((src: string, i: number) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                aria-label={`View photo ${i + 1} of ${vehicle.gallery.length} for ${vehicle.make} ${vehicle.model}`}
                aria-pressed={activeImg === i}
                className={cn(
                  "aspect-[4/3] rounded-lg overflow-hidden border-2 transition-colors",
                  activeImg === i ? "border-primary" : "border-border hover:border-primary/50",
                )}
              >
                <img src={src} alt="" className="size-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className={cn(
                  "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                  vehicle.status === "available" && "bg-success text-success-foreground",
                  vehicle.status === "reserved" && "bg-warning text-warning-foreground",
                  vehicle.status === "sold" && "bg-destructive text-destructive-foreground",
                )}
              >
                {vehicle.status}
              </span>
              <span className="text-xs text-muted-foreground">{vehicle.plate} plate</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight leading-tight">
              {vehicle.make} {vehicle.model}
            </h1>
            <p className="text-muted-foreground mt-1">
              {vehicle.variant} · {vehicle.year}
            </p>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-baseline justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Price
              </span>
              <span className="font-display font-extrabold text-4xl text-primary">
                £{vehicle.price.toLocaleString()}
              </span>
            </div>
            <div className="text-sm text-muted-foreground flex items-center justify-between border-t border-border pt-3">
              <span>Finance from</span>
              <span className="font-semibold text-foreground">£{monthly}/mo</span>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-5">
            <h2 className="font-display font-extrabold text-xl mb-2">Brief info</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {vehicle.shortDescription}
            </p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <BriefSpec
                icon={<Calendar className="size-4" />}
                label="Year"
                value={`${vehicle.year} (${vehicle.plate})`}
              />
              <BriefSpec
                icon={<Gauge className="size-4" />}
                label="Mileage"
                value={`${vehicle.mileage.toLocaleString()} miles`}
              />
              <BriefSpec icon={<Fuel className="size-4" />} label="Fuel" value={vehicle.fuel} />
              <BriefSpec
                icon={<Cog className="size-4" />}
                label="Gearbox"
                value={vehicle.transmission}
              />
              <BriefSpec
                icon={<Palette className="size-4" />}
                label="Colour"
                value={vehicle.colour}
              />
              <BriefSpec
                icon={<DoorOpen className="size-4" />}
                label="Doors"
                value={String(vehicle.doors)}
              />
              <BriefSpec
                icon={<Zap className="size-4" />}
                label="Engine"
                value={`${vehicle.engineSize.toLocaleString()}cc`}
              />
              <BriefSpec
                icon={<Receipt className="size-4" />}
                label="Road tax"
                value={`£${vehicle.roadTax}/yr`}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              size="lg"
              className="gradient-purple text-primary-foreground shadow-glow font-semibold"
              onClick={() => setEnquiryOpen(true)}
            >
              Enquire
            </Button>
            <a href="tel:01522536258">
              <Button size="lg" variant="outline" className="w-full font-semibold">
                <Phone className="size-4 mr-2" /> Call
              </Button>
            </a>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => toggleFav(vehicle.id)}
              className={cn(
                "flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 font-medium text-sm transition-colors",
                isFav(vehicle.id)
                  ? "border-primary text-primary bg-primary-soft"
                  : "border-border hover:border-primary",
              )}
            >
              <Heart className={cn("size-4", isFav(vehicle.id) && "fill-current")} />{" "}
              {isFav(vehicle.id) ? "Saved" : "Save"}
            </button>
            <button
              onClick={() => toggleCmp(vehicle.id)}
              className={cn(
                "flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 font-medium text-sm transition-colors",
                isCmp(vehicle.id)
                  ? "border-primary text-primary bg-primary-soft"
                  : "border-border hover:border-primary",
              )}
            >
              <GitCompareArrows className="size-4" /> Compare
            </button>
          </div>

          <Link to="/finance" search={{ price: String(vehicle.price) }} className="block">
            <Button variant="secondary" size="lg" className="w-full font-semibold">
              Calculate finance
            </Button>
          </Link>
        </div>
      </div>

      {/* Vehicle Information */}
      <section className="mt-12 grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border overflow-hidden">
          <div className="gradient-purple text-primary-foreground px-5 py-3 font-display font-bold uppercase tracking-wider text-sm">
            Vehicle Information
          </div>
          <table className="w-full text-sm">
            <tbody>
              {infoRows.map(([k, v]) => (
                <tr key={k} className="border-b border-border last:border-0">
                  <td className="px-5 py-2.5 font-semibold w-1/2">{k}:</td>
                  <td className="px-5 py-2.5 text-right">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-2xl border border-border overflow-hidden">
          <div className="bg-primary-soft text-primary px-5 py-3 font-display font-bold uppercase tracking-wider text-sm">
            Technical Details
          </div>
          <table className="w-full text-sm">
            <tbody>
              {techRows.map(([k, v]) => (
                <tr key={k} className="border-b border-border last:border-0">
                  <td className="px-5 py-2.5 font-semibold w-1/2">{k}:</td>
                  <td className="px-5 py-2.5 text-right">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Description & Features */}
      <section className="grid lg:grid-cols-2 gap-10 mt-14">
        <div>
          <h2 className="font-display font-extrabold text-2xl mb-4">Description</h2>
          <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
            {vehicle.description}
          </p>
          <p className="text-xs text-muted-foreground mt-4 italic">
            The vehicle specification displayed may not be exact for this vehicle. Please contact us
            to confirm the precise specifications.
          </p>
        </div>
        <div>
          <h2 className="font-display font-extrabold text-2xl mb-4">Features & equipment</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
            {featureList.map((f: string) => (
              <li key={f} className="flex items-center gap-2 text-sm">
                <span className="size-5 rounded-full bg-primary-soft text-primary grid place-items-center shrink-0">
                  <Check className="size-3" />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Finance Quote */}
      <section className="mt-14">
        <h2 className="font-display font-extrabold text-2xl mb-2">Finance quote</h2>
        <p className="text-sm text-muted-foreground mb-5">
          Representative example based on Hire Purchase. Subject to status. 18+ only.
        </p>
        <div className="overflow-x-auto bg-card border border-border rounded-2xl">
          <table className="w-full text-sm">
            <thead className="bg-primary-soft/50 text-xs uppercase tracking-wider">
              <tr>
                {[
                  "Product",
                  "Monthly",
                  "Cash price",
                  "Deposit",
                  "Credit",
                  "1st pmt",
                  "Monthly pmts",
                  "Final pmt",
                  "Total payable",
                  "APR",
                ].map((h) => (
                  <th key={h} className="text-left px-4 py-3 font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="px-4 py-3 font-bold">HP</td>
                <td className="px-4 py-3 font-semibold text-primary">
                  £{vehicle.finance.monthlyPayment.toFixed(2)}
                </td>
                <td className="px-4 py-3">£{vehicle.finance.cashPrice.toLocaleString()}</td>
                <td className="px-4 py-3">£{vehicle.finance.deposit.toLocaleString()}</td>
                <td className="px-4 py-3">£{vehicle.finance.amountOfCredit.toLocaleString()}</td>
                <td className="px-4 py-3">£{vehicle.finance.firstPayment.toFixed(2)}</td>
                <td className="px-4 py-3">
                  £{vehicle.finance.monthlyPayment.toFixed(2)} × {vehicle.finance.monthlyPayments}
                </td>
                <td className="px-4 py-3">£{vehicle.finance.finalPayment.toFixed(2)}</td>
                <td className="px-4 py-3 font-semibold">
                  £{vehicle.finance.totalPayable.toLocaleString()}
                </td>
                <td className="px-4 py-3 font-semibold">{vehicle.finance.apr.toFixed(2)}%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          * Admin fee £{vehicle.finance.adminFee.toFixed(2)} · Option to purchase fee £
          {vehicle.finance.optionToPurchaseFee.toFixed(2)} · Fixed rate{" "}
          {vehicle.finance.fixedRate.toFixed(2)}%
        </p>
      </section>

      {/* Enquiry Modal */}
      {enquiryOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm grid place-items-center p-4"
          onClick={() => setEnquiryOpen(false)}
        >
          <div
            className="bg-card rounded-2xl p-6 max-w-md w-full shadow-lifted"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display font-extrabold text-2xl mb-1">Enquire about this car</h3>
            <p className="text-sm text-muted-foreground mb-5">
              {vehicle.year} {vehicle.make} {vehicle.model}
            </p>
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                toast.success("Enquiry sent — we'll be in touch shortly.");
                setEnquiryOpen(false);
              }}
            >
              <input
                required
                placeholder="Your name"
                className="w-full bg-secondary/60 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                required
                type="email"
                placeholder="Email address"
                className="w-full bg-secondary/60 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                required
                type="tel"
                placeholder="Phone number"
                className="w-full bg-secondary/60 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <textarea
                placeholder="Your message"
                rows={4}
                className="w-full bg-secondary/60 border border-border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <div className="flex gap-2 pt-1">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1"
                  onClick={() => setEnquiryOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 gradient-purple text-primary-foreground">
                  Send enquiry
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function BriefSpec({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl bg-secondary/60 border border-border px-3 py-2.5">
      <div className="flex items-center gap-2 text-muted-foreground mb-1">
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
      </div>
      <p className="font-semibold text-foreground leading-tight">{value}</p>
    </div>
  );
}
