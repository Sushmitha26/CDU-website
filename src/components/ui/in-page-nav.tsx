"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface InPageNavProps {
  sections: { id: string; label: string }[];
  activeSection?: string;
}

export function InPageNav({ sections, activeSection }: InPageNavProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <nav className="sticky top-24 hidden h-fit w-48 flex-col gap-2 lg:flex">
      {sections.map((section) => (
        <a
          key={section.id}
          href={`#${section.id}`}
          onClick={(e) => handleClick(e, section.id)}
          className={cn(
            "relative block px-4 py-2 text-sm font-medium transition-colors hover:text-primary",
            activeSection === section.id
              ? "text-primary"
              : "text-muted-foreground"
          )}
        >
           {activeSection === section.id && (
            <motion.div
              layoutId="activeNav"
              className="absolute inset-y-0 left-0 w-1 rounded-full bg-primary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            />
          )}
          <span className="relative z-10">{section.label}</span>
        </a>
      ))}
    </nav>
  );
}






