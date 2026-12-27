// shadcn/ui Input + Textarea + Label, restyled.
import * as LabelPrimitive from "@radix-ui/react-label";
import * as React from "react";
import { cn } from "@/lib/utils";

const CHEVRON = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2'><path d='m6 9 6 6 6-6'/></svg>")`;

const field =
  "w-full rounded-2xl border border-field-line bg-field px-4 text-base text-ink sm:text-[15px] placeholder:text-muted/70 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15 aria-invalid:border-red-500";

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input data-slot="input" className={cn(field, "h-12", className)} {...props} />;
}
export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cn(field, "min-h-28 py-3", className)} {...props} />;
}
export function Select({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <select
      data-slot="select"
      className={cn(field, "h-12 appearance-none bg-no-repeat pr-10", className)}
      style={{ backgroundImage: CHEVRON, backgroundPosition: "right 1rem center" }}
      {...props}
    />
  );
}
export function Label({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
  return <LabelPrimitive.Root className={cn("text-sm font-medium text-ink-soft", className)} {...props} />;
}
