"use client";

import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CollapsibleLanguageSectionProps {
  isExpanded: boolean;
  children: ReactNode;
  className?: string;
}

export default function CollapsibleLanguageSection({
  isExpanded,
  children,
  className = "",
}: CollapsibleLanguageSectionProps) {
  return (
    <AnimatePresence initial={false}>
      {isExpanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`overflow-hidden ${className}`}
        >
          <div className="pt-4 space-y-4">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
