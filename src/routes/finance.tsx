import { createFileRoute } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { Calculator, ShieldCheck, Clock, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

type Search = { price?: string };

export const Route = createFileRoute("/finance")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    price: typeof s.price === "string" ? s.price : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Car Finance Calculator — Ian Shammon Lincoln" },
      {
        name: "description",
        content:
          "Calculate your monthly car finance payments. Quick online application, competitive rates from 9.9% APR representative.",
      },
      { property: "og:title", content: "Car Finance Calculator — Ian Shammon Lincoln" },
      {
        property: "og:description",
        content:
          "Work out your monthly car payments with our finance calculator. FCA regulated, quick decisions, 9.9% APR representative.",
      },
      { property: "og:url", content: "https://drive-love-deals.lovable.app/finance" },
    ],
    links: [{ rel: "canonical", href: "https://drive-love-deals.lovable.app/finance" }],
  }),
  component: FinancePage,
});

function FinancePage() {
  const search = Route.useSearch();
  const initialPrice = Number(search.price) || 12000;
  const [price, setPrice] = useState(initialPrice);
  const [deposit, setDeposit] = useState(Math.round(initialPrice * 0.1));
  const [term, setTerm] = useState(48);
  const apr = 9.9;

  const { monthly, totalPayable, totalInterest } = useMemo(() => {
    const loan = Math.max(0, price - deposit);
    const r = apr / 100 / 12;
    const n = term;
    const m = loan > 0 ? (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : 0;
    const total = m * n + deposit;
    return {
      monthly: m,
      totalPayable: total,
      totalInterest: m * n - loan,
    };
  }, [price, deposit, term]);

  return (
    <div>
      {/* Hero */}
      <section className="gradient-hero py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-soft text-primary text-xs font-bold uppercase tracking-wider mb-4">
            <Calculator className="size-3.5" /> Finance Calculator
          </div>
          <h1 className="font-display font-extrabold text-4xl md:text-6xl tracking-tight max-w-3xl mx-auto">
            Find a finance plan that suits you
          </h1>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            Adjust the sliders below to see what your monthly payment could look like.
            Representative {apr}% APR.
          </p>
        </div>
      </section>

      <Toaster />

      <section className="mx-auto max-w-7xl px-6 py-14 grid lg:grid-cols-[1.4fr_1fr] gap-8">
        {/* Calculator */}
        <div className="bg-card border border-border rounded-3xl p-6 md:p-10 shadow-card">
          <div className="space-y-8">
            <SliderField
              label="Vehicle price"
              value={price}
              min={2000}
              max={50000}
              step={500}
              format={(v) => `£${v.toLocaleString()}`}
              onChange={(v) => {
                setPrice(v);
                if (deposit > v) setDeposit(Math.round(v * 0.1));
              }}
            />
            <SliderField
              label="Deposit"
              value={deposit}
              min={0}
              max={price}
              step={100}
              format={(v) => `£${v.toLocaleString()}`}
              onChange={setDeposit}
              hint={`${Math.round((deposit / price) * 100)}% of vehicle price`}
            />
            <SliderField
              label="Term length"
              value={term}
              min={12}
              max={60}
              step={12}
              format={(v) => `${v} months (${v / 12} yr)`}
              onChange={setTerm}
            />
          </div>

          <div className="mt-10 pt-8 border-t border-border grid grid-cols-3 gap-4 text-center">
            <Stat label="Monthly" value={`£${monthly.toFixed(2)}`} primary />
            <Stat label="Total interest" value={`£${totalInterest.toFixed(0)}`} />
            <Stat label="Total payable" value={`£${totalPayable.toFixed(0)}`} />
          </div>

          <p className="text-xs text-muted-foreground mt-6 leading-relaxed">
            Representative example: {apr}% APR. The above is an indication only and is subject to
            status. Ian Shammon Ltd is authorised and regulated by the Financial Conduct Authority.
          </p>
        </div>

        {/* Apply form */}
        <div className="bg-primary-deep text-primary-foreground rounded-3xl p-6 md:p-8 shadow-lifted">
          <h2 className="font-display font-extrabold text-2xl mb-1">Apply online</h2>
          <p className="text-sm opacity-80 mb-6">Quick decisions, no obligation.</p>
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success("Application received — we'll be in touch within 1 working day.");
            }}
          >
            <Field placeholder="Full name" name="name" required />
            <Field placeholder="Email address" name="email" type="email" required />
            <Field placeholder="Phone number" name="phone" type="tel" required />
            <Field placeholder="Date of birth (DD/MM/YYYY)" name="dob" required />
            <Field placeholder="Employment status" name="employment" required />
            <Field placeholder="Net monthly income (£)" name="income" type="number" required />
            <Button
              type="submit"
              size="lg"
              className="w-full mt-2 bg-white text-primary-deep hover:bg-white/90 font-bold"
            >
              Submit application
            </Button>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 grid sm:grid-cols-3 gap-4">
        {[
          {
            icon: ShieldCheck,
            t: "FCA Regulated",
            d: "Fully authorised and regulated by the Financial Conduct Authority.",
          },
          { icon: Clock, t: "Fast decisions", d: "Most applications get a decision within hours." },
          {
            icon: BadgeCheck,
            t: "Flexible terms",
            d: "PCP and HP plans, terms from 12 to 60 months.",
          },
        ].map((v) => (
          <div key={v.t} className="bg-card border border-border rounded-2xl p-6">
            <div className="size-11 rounded-xl bg-primary-soft grid place-items-center text-primary mb-4">
              <v.icon className="size-5" />
            </div>
            <h3 className="font-display font-bold text-lg mb-1">{v.t}</h3>
            <p className="text-sm text-muted-foreground">{v.d}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
  hint,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
  hint?: string;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-3">
        <label className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
          {label}
        </label>
        <span className="font-display font-extrabold text-xl text-primary">{format(value)}</span>
      </div>
      <Slider
        value={[value]}
        min={min}
        max={max}
        step={step}
        onValueChange={(v) => onChange(v[0])}
      />
      {hint && <p className="text-xs text-muted-foreground mt-2">{hint}</p>}
    </div>
  );
}

function Stat({ label, value, primary }: { label: string; value: string; primary?: boolean }) {
  return (
    <div>
      <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-1">
        {label}
      </div>
      <div
        className={`font-display font-extrabold ${primary ? "text-3xl md:text-4xl text-primary" : "text-xl"}`}
      >
        {value}
      </div>
    </div>
  );
}

function Field(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full bg-white/10 border border-white/20 placeholder:text-white/60 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-white/40 text-white"
    />
  );
}
