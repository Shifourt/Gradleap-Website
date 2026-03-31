import React from 'react';
import { m } from 'framer-motion';

const shimmerVariants = {
  initial: { x: "-100%" },
  animate: {
    x: "100%",
    transition: { duration: 1.6, repeat: Infinity, ease: "linear" as const },
  },
};

export const Shimmer = () => (
  <m.div
    variants={shimmerVariants}
    initial="initial"
    animate="animate"
    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#019E71]/10 to-transparent z-10"
  />
);
