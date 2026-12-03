"use client";

import { Input, Label } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";

const aud = (n: number) => n.toLocaleString("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });

export function repayment(principal: number, annualRate: number, years: number, periodsPerYear: number) {
  const n = years * periodsPerYear;
  const r = annualRate / 100 / periodsPerYear;
  if (principal <= 0 || n <= 0) return 0;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - (1 + r) ** -n);
}

const freqs = [
  { k: "Monthly", n: 12 },
  { k: "Fortnightly", n: 26 },
  { k: "Weekly", n: 52 },
];

export function RepaymentCalculator({ compact = false }: { compact?: boolean }) {
  const [amount, setAmount] = useState(650000);
  const [rate, setRate] = useState(5.8);
  const [years, setYears] = useState(30);
  const [freq, setFreq] = useState(12);

  const pay = useMemo(() => repayment(amount, rate, years, freq), [amount, rate, years, freq]);
  const total = pay * years * freq;

  return (
    <div className={cn("grid gap-8 rounded-3xl border border-line bg-bg-elevated p-6 sm:p-8", !compact && "lg:grid-cols-2")}>
      <div className="space-y-6">
        <Field label="Loan amount" value={aud(amount)}>
          <input aria-label="Loan amount" type="range" min={100000} max={2000000} step={5000} value={amount} onChange={(e) => setAmount(+e.target.value)} className="h-11 w-full cursor-pointer accent-[var(--glow)] sm:h-6" />
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="rate">Interest rate (% p.a.)</Label>
            <Input id="rate" type="number" inputMode="decimal" step={0.01} min={0} max={20} value={rate} onChange={(e) => setRate(+e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="years">Loan term (years)</Label>
            <Input id="years" type="number" inputMode="numeric" min={1} max={40} value={years} onChange={(e) => setYears(+e.target.value)} />
          </div>
        </div>
        <div role="radiogroup" aria-label="Repayment frequency" className="inline-flex rounded-full border border-line p-1">
          {freqs.map((f) => (
            <button
              key={f.k}
              type="button"
              role="radio"
              aria-checked={freq === f.n}
              onClick={() => setFreq(f.n)}
              className={cn("min-h-11 rounded-full px-4 py-2 text-sm transition sm:min-h-0 sm:py-1.5", freq === f.n ? "bg-cta text-cta-ink" : "text-ink-soft hover:text-ink")}
            >
              {f.k}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-between rounded-2xl bg-[linear-gradient(150deg,color-mix(in_oklab,var(--brand)_16%,transparent),transparent)] p-6" aria-live="polite">
        <div>
          <p className="text-sm text-muted">Estimated {freqs.find((f) => f.n === freq)?.k.toLowerCase()} repayment</p>
          <p className="mt-1 font-display text-6xl text-ink">{aud(pay)}</p>
          <p className="mt-1 text-sm text-muted">Principal and interest</p>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
          <div>
            <dt className="text-muted">Total interest</dt>
            <dd className="text-lg text-ink">{aud(Math.max(total - amount, 0))}</dd>
          </div>
          <div>
            <dt className="text-muted">Total repaid</dt>
            <dd className="text-lg text-ink">{aud(total)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

function Field({ label, value, children }: { label: string; value: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <span className="text-sm font-medium text-ink-soft">{label}</span>
        <span className="font-display text-3xl text-ink">{value}</span>
      </div>
      {children}
    </div>
  );
}
