import { slugify } from "@/lib/content";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

// A small renderer for the Markdown in /content: headings, paragraphs, "-" lists, tables, images, links, bold.

const inlineRe = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;

export function Inline({ text }: { text: string }) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(inlineRe)) {
    out.push(text.slice(last, m.index));
    last = m.index + m[0].length;
    const cls = "text-ink underline decoration-glow/60 underline-offset-4 hover:decoration-glow";
    if (m[3]) out.push(<strong className="font-semibold text-ink">{m[3]}</strong>);
    else if (m[2].startsWith("/")) out.push(<Link href={m[2]} className={cls}>{m[1]}</Link>);
    else out.push(<a href={m[2]} className={cls} {...(m[2].startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>{m[1]}</a>);
  }
  out.push(text.slice(last));
  return <>{out.map((n, i) => <Fragment key={i}>{n}</Fragment>)}</>;
}

function Block({ b }: { b: string }) {
  if (b.startsWith("### ")) return <h3 className="pt-2 text-xl font-medium text-ink">{b.slice(4)}</h3>;
  if (b.startsWith("## ")) {
    const t = b.slice(3);
    return <h2 id={slugify(t)} className="scroll-mt-28 pt-8 font-display text-4xl leading-tight text-ink sm:text-5xl">{t}</h2>;
  }
  if (b.startsWith("- ")) {
    return (
      <ul className="space-y-2.5">
        {b.split("\n").map((l, i) => (
          <li key={i} className="flex gap-3">
            <span aria-hidden className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-glow" />
            <span><Inline text={l.slice(2)} /></span>
          </li>
        ))}
      </ul>
    );
  }
  if (b.startsWith("| ")) {
    const rows = b.split("\n").filter((r) => !r.startsWith("|---")).map((r) => r.slice(1, -1).split("|").map((c) => c.trim()));
    const [head, ...rest] = rows;
    return (
      <div className="overflow-x-auto rounded-2xl border border-line">
        <table className={`w-full text-left text-base ${head.length > 2 ? "max-sm:text-sm sm:min-w-[34rem]" : ""}`}>
          <thead className="bg-ink/5 text-ink">
            <tr>{head.map((c, i) => (c ? <th key={i} scope="col" className="px-3 py-3 sm:px-4 font-medium">{c}</th> : <td key={i} />))}</tr>
          </thead>
          <tbody>
            {rest.map((r, i) => (
              <tr key={i} className="border-t border-line align-top">
                {r.map((c, j) => (j === 0 ? <th key={j} scope="row" className="px-3 py-3 sm:px-4 font-medium text-ink"><Inline text={c} /></th> : <td key={j} className="px-3 py-3 sm:px-4"><Inline text={c} /></td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  const img = b.match(/^!\[([^\]]*)\]\((\S+) "([^"]*)"\)$/);
  if (img) {
    return (
      <figure className="py-2">
        <Image src={img[2]} alt={img[1]} width={1200} height={700} sizes="(min-width: 768px) 720px, 100vw" className="h-auto w-full rounded-2xl border border-line" />
        <figcaption className="mt-3 text-sm text-muted">{img[3]}</figcaption>
      </figure>
    );
  }
  return <p><Inline text={b} /></p>;
}

const blocks = (md: string) => md.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);

export function Markdown({ text }: { text: string }) {
  return <div className="space-y-5 text-lg leading-relaxed text-ink-soft">{blocks(text).map((b, i) => <Block key={i} b={b} />)}</div>;
}

// Service pages: each "## heading" becomes a row with the heading on the left and its copy on the right.
export function MarkdownRows({ text }: { text: string }) {
  const parts = text.split(/^## /m).filter((p) => p.trim());
  return (
    <div className="divide-y divide-line border-y border-line">
      {parts.map((p) => {
        const i = p.indexOf("\n");
        const title = p.slice(0, i).trim();
        return (
          <section key={title} className="grid gap-5 py-10 sm:py-14 lg:grid-cols-12 lg:gap-12">
            <h2 className="text-balance font-display text-3xl leading-tight text-ink sm:text-4xl lg:col-span-5">{title}</h2>
            <div className="min-w-0 lg:col-span-7"><Markdown text={p.slice(i)} /></div>
          </section>
        );
      })}
    </div>
  );
}
