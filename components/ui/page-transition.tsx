"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      {/* Blue sweep overlay */}
      <motion.div
        className="fixed inset-0 z-[9998] pointer-events-none bg-gradient-to-r from-primary/30 via-sky-500/20 to-transparent origin-left"
        initial={{ scaleX: 1 }}
        animate={{ scaleX: 0 }}
        transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        aria-hidden="true"
      />
      {children}
    </motion.div>
  );
}
