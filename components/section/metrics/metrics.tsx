"use client";

import { useEffect } from "react";
import { motion, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { metrics } from "@/data/metrics";
import { fadeInUp } from "@/lib/animations";

function CountUp({ value, suffix }: { value: number; suffix: string }) {
  const shouldReduceMotion = useReducedMotion();
  const spring = useSpring(0, { stiffness: 70, damping: 20 });
  const rounded = useTransform(spring, (latest) => Math.floor(latest));

  useEffect(() => {
    spring.set(0);
  }, [spring]);

  useEffect(() => {
    if (shouldReduceMotion) {
      spring.set(value);
      return;
    }

    spring.set(value);
  }, [spring, shouldReduceMotion, value]);

  return (
    <motion.span className="section-title font-cabinet text-[clamp(2rem,5vw,3.75rem)]">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </motion.span>
  );
}

const MetricsSection = () => {
  return (
    <section id="metrics" className="portfolio-shell theme-default py-24 md:py-32">
      <motion.h2
        {...fadeInUp}
        className="section-title font-cabinet text-[clamp(2.2rem,5.5vw,4.5rem)] font-semibold tracking-tight"
      >
        Metrics
      </motion.h2>

      <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2">
        {metrics.map((metric, index) => (
          <motion.article
            key={metric.label}
            {...fadeInUp}
            className={[
              "p-7 md:p-9",
              index % 2 === 0 ? "card-surface theme-default" : "card-surface-light theme-inverse",
            ].join(" ")}
          >
            <CountUp value={metric.value} suffix={metric.suffix} />
            <p className="section-copy mt-4">{metric.label}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default MetricsSection;
