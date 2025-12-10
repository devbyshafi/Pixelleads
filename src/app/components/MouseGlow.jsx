"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function MouseGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  const smoothX = useSpring(x, { stiffness: 140, damping: 18, mass: 0.2 });
  const smoothY = useSpring(y, { stiffness: 140, damping: 18, mass: 0.2 });

  // Click flash state
  const flash = useMotionValue(0);
  const flashBase = useMotionValue(1.05);

  const flashScale = useSpring(flashBase, { stiffness: 240, damping: 22, mass: 0.12 });
  const flashOpacity = useSpring(flash, { stiffness: 240, damping: 24, mass: 0.08 });
  const opacityLg = useTransform(flashOpacity, (v) => 0.65 + v * 0.9);
  const opacityMd = useTransform(flashOpacity, (v) => 0.7 + v * 0.8);
  const opacitySm = useTransform(flashOpacity, (v) => 0.45 + v * 0.6);

  useEffect(() => {
    const handleMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const handleDown = () => {
      flash.set(1.2);
      flashBase.set(1.35);
      setTimeout(() => {
        flash.set(0);
        flashBase.set(1.05);
      }, 80);
    };
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerdown", handleDown);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
    };
  }, [x, y, flash, flashBase]);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40"
      style={{ translateX: smoothX, translateY: smoothY }}
    >
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-[radial-gradient(circle_at_center,rgba(124,209,190,0.36),rgba(56,189,248,0))] blur-3xl opacity-50 transition-opacity duration-300"
        style={{
          scale: flashScale,
          opacity: opacityLg,
        }}
      />
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-[radial-gradient(circle_at_center,rgba(124,209,190,0.55),rgba(124,209,190,0))] blur-xl"
        style={{
          scale: flashScale,
          opacity: opacityMd,
        }}
      />
      <motion.div
        className="absolute -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.22),rgba(56,189,248,0))] blur-2xl"
        style={{
          scale: flashScale,
          opacity: opacitySm,
        }}
      />
    </motion.div>
  );
}
