"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function TrailCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => setPosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-36 h-36 rounded-full opacity-60 blur-3xl pointer-events-none mix-blend-difference"
        style={{ background: "var(--accent)" }}
        animate={{
          x: position.x - 48,
          y: position.y - 48,
        }}
        transition={{ type: "spring", stiffness: 80, damping: 20 }}
      />

      {/* Inner solid dot (smaller & sharper) */}
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 rounded-full pointer-events-none mix-blend-difference"
        style={{ background: "var(--accent)" }}
        animate={{
          x: position.x - 6,
          y: position.y - 6,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />
    </>
  );
}
