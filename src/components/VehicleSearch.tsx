import { useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MAKES, FUELS, TRANSMISSIONS } from "@/data/vehicles";

export function VehicleSearch({ compact = false }: { compact?: boolean }) {
  const navigate = useNavigate();
  const [make, setMake] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [fuel, setFuel] = useState("");
  const [transmission, setTransmission] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const search: Record<string, string> = {};
    if (make) search.make = make;
    if (maxPrice) search.maxPrice = maxPrice;
    if (fuel) search.fuel = fuel;
    if (transmission) search.transmission = transmission;
    navigate({ to: "/vehicles", search });
  };

  return (
    <form
      onSubmit={onSubmit}
      className={`bg-card border border-border rounded-2xl shadow-lifted p-3 md:p-4 grid grid-cols-2 md:grid-cols-5 gap-2 ${compact ? "" : ""}`}
    >
      <Select label="Make" value={make} onChange={setMake} options={["Any make", ...MAKES]} />
      <Select
        label="Max Price"
        value={maxPrice}
        onChange={setMaxPrice}
        options={["No limit", "£5,000", "£10,000", "£15,000", "£20,000"]}
        valueMap={{ "£5,000": "5000", "£10,000": "10000", "£15,000": "15000", "£20,000": "20000" }}
      />
      <Select label="Fuel" value={fuel} onChange={setFuel} options={["Any fuel", ...FUELS]} />
      <Select
        label="Gearbox"
        value={transmission}
        onChange={setTransmission}
        options={["Any", ...TRANSMISSIONS]}
      />
      <Button
        type="submit"
        size="lg"
        className="gradient-purple text-primary-foreground h-full font-semibold shadow-glow col-span-2 md:col-span-1"
      >
        <Search className="size-4 mr-2" /> Search
      </Button>
    </form>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  valueMap,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  valueMap?: Record<string, string>;
}) {
  return (
    <label className="bg-secondary/60 hover:bg-secondary px-3.5 py-2.5 rounded-xl flex flex-col gap-0.5 cursor-pointer transition-colors">
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => {
          const v = e.target.value;
          if (v === options[0]) onChange("");
          else onChange(valueMap?.[v] ?? v);
        }}
        className="bg-transparent text-sm font-semibold focus:outline-none cursor-pointer text-foreground"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}
