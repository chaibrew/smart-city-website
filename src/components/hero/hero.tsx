"use client";

import { Meteors } from "@/components/magicui/meteors";
import { BlurText } from "@/components/reactbits/blur-text";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { ArrowRight, Phone, Star } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FarLayer, ForegroundTrees, MidLayer, NearLayer } from "./ainslie-scene";
import { stars } from "./scene-data";

/*
  Opening sequence (about 3.5 seconds, plays once):
  0.0s  dusk fades to night
  0.3s  lights switch on in a wave down Anzac Parade, then bridges, suburbs and Civic
  2.1s  Telstra Tower switches on last
  2.2s  network lines draw between the landmarks; reflections ripple in the lake
  2.6s  headline appears with a shooting star
  Throughout: stars drift slowly; a shooting star crosses right to left every 12 seconds.
  Scrolling, a key press or a tap skips straight to the end. Reduced motion shows the end state.
*/

// Starts just off the right edge, near the top, and travels right to left.
const METEOR_POS = [{ left: 102, top: 6 }];

export function Hero() {
  const reduce = !!useReducedMotion();
  const [lit, setLit] = useState(false);
  const [instant, setInstant] = useState(false);
  const [lines, setLines] = useState(false);
  const [headline, setHeadline] = useState(false);
  const [meteor, setMeteor] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (reduce) {
      setInstant(true);
      setLit(true);
      setLines(true);
      setHeadline(true);
      return;
    }
    const timers = [
      setTimeout(() => setLit(true), 60),
      setTimeout(() => setLines(true), 2200),
      setTimeout(() => setHeadline(true), 2550),
      setTimeout(() => setMeteor(true), 2650),
    ];
    const skip = () => {
      timers.forEach(clearTimeout);
      setInstant(true);
      setLit(true);
      setLines(true);
      setHeadline(true);
      setMeteor(true);
      cleanup();
    };
    const evs = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    const cleanup = () => evs.forEach((e) => window.removeEventListener(e, skip));
    evs.forEach((e) => window.addEventListener(e, skip, { passive: true, once: true }));
    const done = setTimeout(cleanup, 4000);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(done);
      cleanup();
    };
  }, [reduce]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const tilt = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 9]);
  const farY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 50]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 110]);
  const nearY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 190]);
  // How far the parade (near layer) has pulled away from the lake (mid layer), so the mid layer can fill the gap.
  const paradeGap = useTransform(() => nearY.get() - midY.get());
  const skyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 30]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -80]);
  const textO = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const fast = instant || reduce;

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-[linear-gradient(to_bottom,var(--s-sky-top),var(--s-sky-mid)_62%,var(--s-sky-hor))]"
    >
      {/* Star field with slow drift */}
      <motion.div style={{ y: skyY, opacity: "var(--s-star-o)" }} className="pointer-events-none absolute inset-0 -z-10">
        <svg
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMin slice"
          className={`absolute inset-0 h-full w-[115%] ${reduce ? "" : "animate-star-drift"}`}
          aria-hidden
        >
          {stars.map((s, i) => (
            <circle
              key={i}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill="#fff"
              className={s.tw && !reduce ? "animate-twinkle" : ""}
              style={{ opacity: s.o, ["--o" as string]: s.o, ["--tw" as string]: `${s.tw}s` }}
            />
          ))}
        </svg>
      </motion.div>

      {/* Dusk that fades to night as the lights come on (night only) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 hidden bg-[linear-gradient(to_bottom,#1b2456_0%,#5b3f7a_45%,#d9825a_80%)] transition-opacity ease-out dark:block"
        style={{ opacity: lit ? 0 : 0.9, transitionDuration: fast ? "300ms" : "2400ms" }}
      />

      {/* Shooting star: first one cued with the headline, then every 12 seconds, right to left */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" style={{ opacity: "var(--s-star-o)" }}>
        {meteor && (
          <Meteors number={1} positions={METEOR_POS} minDelay={0} maxDelay={0} loop={12} angle={342} />
        )}
      </div>

      {/* The scene, in layers with 3D depth (perspective origin at the bottom, tilting as you scroll) */}
      <div
        className="scene pointer-events-none absolute bottom-0 left-1/2 aspect-[16/9] w-[max(100vw,min(178svh,165vw))] -translate-x-1/2 perspective-[1600px] perspective-origin-bottom"
        data-lit={lit ? "" : undefined}
        data-instant={fast ? "" : undefined}
        data-net={lines ? "" : undefined}
      >
        <motion.div className="absolute inset-0 origin-bottom transform-3d" style={{ rotateX: tilt }}>
          <motion.div className="absolute inset-0 [transform:translateZ(-90px)_scale(1.056)]" style={{ y: farY }}>
            <FarLayer play={lit} reduce={reduce} />
          </motion.div>
          <motion.div className="absolute inset-0 [transform:translateZ(-30px)]" style={{ y: midY }}>
            <MidLayer reduce={fast} linesProgress={lines} gap={paradeGap} />
          </motion.div>
          <motion.div className="absolute inset-0" style={{ y: nearY }}>
            <NearLayer reduce={fast} />
          </motion.div>
          <motion.div className="absolute inset-0 [transform:translateZ(30px)_scale(0.98)]" style={{ y: nearY }}>
            <ForegroundTrees />
          </motion.div>
        </motion.div>
      </div>

      {/* Legibility scrim behind the copy */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(60%_62%_at_14%_44%,color-mix(in_oklab,var(--s-scrim)_var(--s-scrim-o),transparent),transparent_72%)] max-lg:bg-[radial-gradient(110%_55%_at_50%_30%,color-mix(in_oklab,var(--s-scrim)_var(--s-scrim-o),transparent),transparent_78%)]"
      />

      {/* Sunrise only: a soft cream wash behind the left-hand copy on wide screens */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 hidden bg-[linear-gradient(90deg,color-mix(in_oklab,var(--bg)_55%,transparent)_0%,color-mix(in_oklab,var(--bg)_34%,transparent)_30%,transparent_52%)] lg:block dark:hidden"
      />

      {/* Copy */}
      <motion.div style={{ y: textY, opacity: textO }} className="relative z-10 mx-auto flex h-full max-w-7xl flex-col px-5 pt-28 sm:px-8 lg:justify-start lg:pt-[19svh]">
        <div className="max-w-2xl max-lg:mx-auto max-lg:text-center">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: fast ? 0 : 0.4, duration: 0.8 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-bg/30 px-3 py-1.5 text-[13px] text-ink-soft backdrop-blur-md dark:border-white/15 dark:bg-white/5"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-glow opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-glow" />
            </span>
            Wright, Canberra · Helping clients Australia-wide
          </motion.p>

          <h1 id="hero-title" className="font-display text-[clamp(3.2rem,9vw,7.25rem)] leading-[0.92] tracking-[-0.02em] text-ink">
            {/* Visible to crawlers and screen readers immediately */}
            <span className="sr-only">{site.tagline} Canberra mortgage broker.</span>
            <BlurText text="The smart way" play={headline} delay={0} as="span" className="block" />
            <BlurText text="home." play={headline} delay={0.28} as="span" className="block italic text-accent" />
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={headline ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: fast ? 0 : 0.55, duration: 0.8 }}
            className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-ink-soft sm:text-xl max-lg:mx-auto [text-shadow:0_1px_12px_var(--s-scrim)]"
          >
            Local Canberra brokers who&apos;ve bought, invested and built a life here, just like you.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={headline ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: fast ? 0 : 0.75, duration: 0.8 }}
            className="mt-9 flex flex-wrap items-center gap-3 max-lg:justify-center"
          >
            <Button asChild size="lg" variant="glow">
              <Link href="/contact#enquire">
                Start your enquiry <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-bg/90 backdrop-blur-md dark:bg-bg/40">
              <a href={site.phoneHref}>
                <Phone /> {site.phone}
              </a>
            </Button>
          </motion.div>

          <motion.a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener"
            initial={reduce ? false : { opacity: 0 }}
            animate={headline ? { opacity: 1 } : undefined}
            transition={{ delay: fast ? 0 : 1, duration: 0.8 }}
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/10 bg-bg/90 px-4 text-sm text-ink backdrop-blur-md hover:bg-bg max-lg:justify-center sm:mt-7 dark:border-transparent dark:bg-transparent dark:px-0 dark:text-ink-soft dark:backdrop-blur-none dark:[text-shadow:0_1px_10px_var(--s-scrim)] dark:hover:bg-transparent dark:hover:text-ink"
          >
            <span className="flex text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-3.5 fill-current" />
              ))}
            </span>
            <span>
              <strong className="font-semibold text-ink">{site.googleRating.value.toFixed(1)}</strong> from {site.googleRating.count} Google reviews
            </span>
          </motion.a>
        </div>
      </motion.div>

      {/* Fade into the page */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-b from-transparent via-bg/60 to-bg dark:h-12 dark:via-transparent" />
    </section>
  );
}
