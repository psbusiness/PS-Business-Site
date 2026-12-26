import type { ReactNode } from "react";
import * as m from "framer-motion/m";
import { fadeUpSimple } from "./motion";

/** Fades its content in the first time it enters the screen. */
export function Reveal({
  children,
  className,
  margin,
}: {
  children: ReactNode;
  className?: string;
  margin?: string;
}) {
  return (
    <m.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin }}
      variants={fadeUpSimple}
      className={className}
    >
      {children}
    </m.div>
  );
}
