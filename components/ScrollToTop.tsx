"use client";

import React, { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import { Button } from "./ui/Button";
import { motion, AnimatePresence } from "framer-motion";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 900) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          className="fixed bottom-[4.25rem] right-3 z-40 sm:bottom-[5.25rem] sm:right-5"
        >
          <Button
            onClick={scrollToTop}
            size="sm"
            className="h-9 w-9 rounded-full p-0 shadow-lg bg-[#0b2a4a] hover:bg-[#0067b8] text-white sm:h-10 sm:w-10"
          >
            <ChevronUp size={20} />
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
