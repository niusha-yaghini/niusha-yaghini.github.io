"use client";
import { motion } from "motion/react";

export function Reveal({
  children,
  className = "",
  index = 0,
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={false}
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        visible: {
          y: [10, 0],
          transition: { duration: 0.45, delay: index * 0.06, ease: "easeOut" },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
