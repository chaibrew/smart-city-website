"use client";
// Adapted from React Bits "BlurText" (MIT, reactbits.dev), using Motion.
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Props = {
  text: string;
  className?: string;
  delay?: number; // seconds before the first word
  stagger?: number;
  play?: boolean;
  as?: "h1" | "h2" | "p" | "span";
  italicWords?: string[];
};

export function BlurText({ text, className, delay = 0, stagger = 0.08, play = true, as = "span", italicWords = [] }: Props) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const Tag = motion[as];
  return (
    <Tag className={cn(className)}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          aria-hidden
          className={cn("inline-block will-change-[filter,transform,opacity]", italicWords.includes(w.replace(/[.,]/g, "")) && "italic")}
          initial={reduce ? false : { filter: "blur(12px)", opacity: 0, y: 18 }}
          animate={play ? { filter: "blur(0px)", opacity: 1, y: 0 } : undefined}
          transition={{ delay: delay + i * stagger, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {w}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
