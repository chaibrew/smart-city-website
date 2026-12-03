"use client";

import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

type Errors = Partial<Record<string, string[]>>;

export function EnquiryForm({ defaultNeed = "" }: { defaultNeed?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [msg, setMsg] = useState("");

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setState("sending");
    setErrors({});
    const data = Object.fromEntries(new FormData(ev.currentTarget).entries());
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (json.ok) return setState("done");
      setErrors(json.errors ?? {});
      setMsg(json.error ?? "Please check the highlighted fields.");
      setState("error");
    } catch {
      setMsg(`Something went wrong. Please call us on ${site.phone}.`);
      setState("error");
    }
  }

  const err = (k: string) => errors[k]?.[0];

  return (
    <div className="relative rounded-[2rem] border border-line bg-bg-elevated p-6 shadow-[0_40px_120px_-60px_rgb(0_0_0/0.5)] sm:p-10">
      <AnimatePresence mode="wait">
        {state === "done" ? (
          <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-16 text-center" role="status">
            <CheckCircle2 className="mx-auto size-12 text-accent" />
            <h3 className="mt-6 font-display text-4xl text-ink">Thanks, we&apos;ve got it.</h3>
            <p className="mx-auto mt-3 max-w-md text-ink-soft">
              We&apos;ll be in touch within one business day. If it&apos;s urgent, call us on{" "}
              <a className="text-ink underline" href={site.phoneHref}>{site.phone}</a>.
            </p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2" exit={{ opacity: 0 }}>
            <F id="name" label="Full name" error={err("name")}>
              <Input id="name" name="name" autoComplete="name" required aria-invalid={!!err("name")} />
            </F>
            <F id="phone" label="Phone" error={err("phone")}>
              <Input id="phone" name="phone" type="tel" autoComplete="tel" required aria-invalid={!!err("phone")} />
            </F>
            <F id="email" label="Email" error={err("email")}>
              <Input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!err("email")} />
            </F>
            <F id="need" label="I'm looking for" error={err("need")}>
              <Select id="need" name="need" defaultValue={defaultNeed} required aria-invalid={!!err("need")}>
                <option value="" disabled>Choose one</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.title}>{s.title}</option>
                ))}
                <option value="Not sure yet">Not sure yet</option>
              </Select>
            </F>
            <F id="timeframe" label="When are you hoping to buy or switch?">
              <Select id="timeframe" name="timeframe" defaultValue="">
                <option value="">Select</option>
                <option>As soon as possible</option>
                <option>In 1–3 months</option>
                <option>In 3–6 months</option>
                <option>Just exploring</option>
              </Select>
            </F>
            <F id="suburb" label="Suburb">
              <Input id="suburb" name="suburb" autoComplete="address-level2" placeholder="e.g. Coombs" />
            </F>
            <div className="sm:col-span-2">
              <F id="message" label="Anything else we should know? (optional)">
                <Textarea id="message" name="message" placeholder="Tell us a little about your plans" />
              </F>
            </div>
            <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-start gap-3 py-1 text-sm text-ink-soft">
                <input type="checkbox" name="consent" className="mt-0.5 size-5 shrink-0 accent-[var(--glow)] sm:size-4" aria-invalid={!!err("consent")} />
                <span>
                  I agree to SmartCity Loan Advisory contacting me about my enquiry, and I&apos;ve read the{" "}
                  <Link href="/privacy" className="underline">privacy policy</Link>.
                </span>
              </label>
              {err("consent") && <p className="mt-1 text-sm text-red-500">{err("consent")}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <Button type="submit" size="lg" variant="glow" disabled={state === "sending"}>
                {state === "sending" ? <Loader2 className="animate-spin" /> : null}
                Send enquiry <ArrowRight />
              </Button>
              <p className="text-sm text-muted">Free, no obligation, and no credit check.</p>
            </div>
            {state === "error" && (
              <p role="alert" className="text-sm text-red-500 sm:col-span-2">{msg}</p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function F({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
}
