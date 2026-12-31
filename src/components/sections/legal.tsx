export function Legal({ children }: { children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-3xl space-y-5 px-5 pb-20 text-lg leading-relaxed text-ink-soft sm:px-8 sm:pb-28 [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_h2]:pt-6 [&_h2]:font-display [&_h2]:text-4xl [&_h2]:leading-tight [&_h2]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
      {children}
    </section>
  );
}
