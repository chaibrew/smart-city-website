"use client";

import { Input, Label, Select } from "@/components/ui/input";
import { useMemo, useState } from "react";

const aud = (n: number) => n.toLocaleString("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });

// Australian resident income tax, 2026–27 rates, plus 2% Medicare levy. Rough only.
function netAnnual(gross: number) {
  const b = [
    [18200, 0],
    [45000, 0.15],
    [135000, 0.3],
    [190000, 0.37],
    [Infinity, 0.45],
  ] as const;
  let tax = 0;
  let prev = 0;
  for (const [cap, rate] of b) {
    if (gross > prev) tax += (Math.min(gross, cap) - prev) * rate;
    prev = cap;
  }
  return gross - tax - gross * 0.02;
}

export function BorrowingCalculator() {
  const [income1, setIncome1] = useState(110000);
  const [income2, setIncome2] = useState(0);
  const [dependants, setDependants] = useState(0);
  const [debts, setDebts] = useState(0);
  const [cards, setCards] = useState(5000);
  const [rate, setRate] = useState(5.8);

  const result = useMemo(() => {
    const adults = income2 > 0 ? 2 : 1;
    const net = (netAnnual(income1) + netAnnual(income2)) / 12;
    // Indicative living expenses, similar in spirit to lender benchmarks.
    const living = 2100 + (adults - 1) * 950 + dependants * 520;
    const surplus = net - living - debts - cards * 0.038;
    const assessed = (rate + 3) / 100 / 12; // lenders test at your rate plus a 3% buffer
    const n = 360;
    const max = surplus > 0 ? (surplus * (1 - (1 + assessed) ** -n)) / assessed : 0;
    return { max: Math.max(Math.floor(max / 1000) * 1000, 0), surplus };
  }, [income1, income2, dependants, debts, cards, rate]);

  return (
    <div className="grid gap-8 rounded-3xl border border-line bg-bg-elevated p-6 sm:p-8 lg:grid-cols-2">
      <div className="grid gap-5 sm:grid-cols-2">
        <Num id="i1" label="Your income (before tax, $/yr)" v={income1} set={setIncome1} />
        <Num id="i2" label="Partner's income ($/yr)" v={income2} set={setIncome2} />
        <div className="space-y-2">
          <Label htmlFor="dep">Dependants</Label>
          <Select id="dep" value={dependants} onChange={(e) => setDependants(+e.target.value)}>
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </Select>
        </div>
        <Num id="debts" label="Other loan repayments ($/month)" v={debts} set={setDebts} />
        <Num id="cards" label="Total credit card limits ($)" v={cards} set={setCards} />
        <Num id="brate" label="Interest rate (% p.a.)" v={rate} set={setRate} step={0.01} />
      </div>
      <div className="flex flex-col justify-between rounded-2xl bg-[linear-gradient(150deg,color-mix(in_oklab,var(--glow)_16%,transparent),transparent)] p-6" aria-live="polite">
        <div>
          <p className="text-sm text-muted">You may be able to borrow around</p>
          <p className="mt-1 font-display text-6xl text-ink">{aud(result.max)}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            Rough guide only. Lenders check you could still afford the loan if your rate were 3 percentage points higher. They also estimate living costs differently, so results vary by up to 20% between lenders. We can tell you which lenders may suit you.
          </p>
        </div>
      </div>
    </div>
  );
}

function Num({ id, label, v, set, step = 1000 }: { id: string; label: string; v: number; set: (n: number) => void; step?: number }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type="number" inputMode="decimal" min={0} step={step} value={v} onChange={(e) => set(+e.target.value)} />
    </div>
  );
}
