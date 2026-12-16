"use client";

import { ENQUIRY_FLAG } from "@/components/analytics";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/input";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ArrowRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

const TICK = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%231a1206' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'><path d='M20 6 9 17l-5-5'/></svg>")`;

type Errors = Partial<Record<string, string[]>>;

// compact: the short version used at the top of the suburb pages.
export function EnquiryForm({ defaultNeed = "", compact = false, title, note, suburb, example = "e.g. We're hoping to buy in Coombs next year" }: { defaultNeed?: string; compact?: boolean; title?: string; note?: string; suburb?: string; example?: string }) {
  const uid = useId(); // two forms can share a page
  const id = (k: string) => `${uid}-${k}`;
  const [state, setState] = useState<"idle" | "sending" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [msg, setMsg] = useState("");

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setState("sending");
    setErrors({});
    const data = Object.fromEntries(new FormData(ev.currentTarget).entries());
    try {
      const res = await fetch("/api/enquiry/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json();
      if (json.ok) {
        // A full page load (not a client-side navigation) so the conversion tag sees /thank-you/. See components/analytics.tsx.
        try {
          sessionStorage.setItem(ENQUIRY_FLAG, "1");
        } catch {}
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination
        window.location.assign("/thank-you/");
        return;
      }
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
    <div className={cn("relative rounded-[2rem] border border-line bg-bg-elevated p-6 shadow-[0_40px_120px_-60px_rgb(0_0_0/0.5)]", compact ? "sm:p-8" : "sm:p-10")}>
      {title && (
        <div className="mb-6">
          <h2 className={cn("font-display text-3xl text-ink", !compact && "sm:text-4xl")}>{title}</h2>
          {note && <p className="mt-1 text-muted">{note}</p>}
        </div>
      )}
      <form onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
        <F id={id("name")} label="Full name" error={err("name")}>
          <Input id={id("name")} name="name" autoComplete="name" required aria-invalid={!!err("name")} />
        </F>
        <F id={id("phone")} label="Phone" error={err("phone")}>
          <Input id={id("phone")} name="phone" type="tel" autoComplete="tel" required aria-invalid={!!err("phone")} />
        </F>
        <F id={id("email")} label="Email" error={err("email")}>
          <Input id={id("email")} name="email" type="email" autoComplete="email" required aria-invalid={!!err("email")} />
        </F>
        {compact ? (
          <>
            <input type="hidden" name="need" value={defaultNeed || "Not sure yet"} />
            <F id={id("suburb")} label="Suburb">
              <Input id={id("suburb")} name="suburb" defaultValue={suburb} autoComplete="address-level2" placeholder="e.g. Coombs" />
            </F>
          </>
        ) : (
          <F id={id("need")} label="I'm looking for" error={err("need")}>
            <Select id={id("need")} name="need" defaultValue={defaultNeed} required aria-invalid={!!err("need")}>
              <option value="" disabled>Choose one</option>
              {services.map((s) => (
                <option key={s.slug} value={s.title}>{s.title}</option>
              ))}
              <option value="Not sure yet">Not sure yet</option>
            </Select>
          </F>
        )}
        <div className="sm:col-span-2">
          <F id={id("message")} label="Anything else we should know? (optional)">
            <Textarea id={id("message")} name="message" placeholder={example} />
          </F>
        </div>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 py-1 text-sm text-ink-soft">
            <input type="checkbox" name="consent" className="mt-0.5 size-5 shrink-0 cursor-pointer appearance-none rounded-md border-2 border-muted bg-field bg-center bg-no-repeat outline-none checked:border-glow checked:bg-glow checked:bg-[image:var(--tick)] focus-visible:ring-4 focus-visible:ring-brand/30 aria-invalid:border-red-500" style={{ "--tick": TICK } as React.CSSProperties} aria-invalid={!!err("consent")} />
            <span>
              I consent to SmartCity collecting, using and disclosing my personal information to help with my credit needs and contact me about this enquiry, as set out in the{" "}
              <Link href="/privacy-policy/" className="underline">privacy policy</Link>.
            </span>
          </label>
          {err("consent") && <p className="mt-1 text-sm text-red-500">{err("consent")}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
          <Button type="submit" size="lg" variant="glow" disabled={state === "sending"}>
            {state === "sending" ? <Loader2 className="animate-spin" /> : null}
            Book my free chat <ArrowRight />
          </Button>
          <p className="text-sm text-muted">Free, no obligation, and no credit check.</p>
        </div>
        {state === "error" && (
          <p role="alert" className="text-sm text-red-500 sm:col-span-2">{msg}</p>
        )}
      </form>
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
