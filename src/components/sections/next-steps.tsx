import { cn } from "@/lib/utils";

// What happens after someone sends the form. Shown beside every enquiry form, on Contact and on the thank you page.
const steps = [
  { t: "We call you", b: "Prasanth or one of the team will ring, usually the same business day.", brief: "We call you for a short chat" },
  { t: "We ask a few questions", b: "Your plans, income, savings and any debts. A rough idea is fine.", brief: "We ask about your plans and finances; a rough idea is fine" },
  { t: "You hear what's realistic", b: "We'll explain your options and the next step. What you do with it is up to you.", brief: "You hear your options, and what you do next is up to you" },
];

// brief: one line per step, for beside the form.
export function NextSteps({ className, cards = false, brief = false }: { className?: string; cards?: boolean; brief?: boolean }) {
  return (
    <ol className={cn(cards ? "grid gap-4 md:grid-cols-3" : "space-y-5", className)}>
      {steps.map((s, i) => (
        <li key={s.t} className={cn("flex gap-4", cards && "rounded-3xl border border-line p-7")}>
          <span className="w-6 shrink-0 font-display text-3xl leading-none text-accent" aria-hidden>{i + 1}</span>
          {brief ? (
            <p className="pt-0.5 text-lg text-ink-soft">{s.brief}</p>
          ) : (
            <div>
              <h3 className="font-medium text-ink">{s.t}</h3>
              <p className="mt-1 text-ink-soft">{s.b}</p>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
