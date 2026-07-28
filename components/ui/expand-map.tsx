"use client";

import type React from "react";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface LocationMapProps {
  location?: string;
  coordinates?: string;
  className?: string;
}

export function LocationMap({
  location = "Salon Alexia",
  coordinates = "Strada 13 Decembrie nr. 25A, Fălticeni, Suceava",
  className,
}: LocationMapProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-50, 50], [6, -6]);
  const rotateY = useTransform(mouseX, [-50, 50], [-6, 6]);

  const springRotateX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (event: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseX.set(event.clientX - (rect.left + rect.width / 2));
    mouseY.set(event.clientY - (rect.top + rect.height / 2));
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={containerRef}
      className={`relative cursor-pointer select-none ${className ?? ""}`}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => setIsExpanded((value) => !value)}
    >
      <motion.div
        className="relative overflow-hidden rounded-none border border-[#d4c4ad] bg-[#faf7f2] text-[#3d2f2a]"
        style={{ rotateX: springRotateX, rotateY: springRotateY, transformStyle: "preserve-3d" }}
        animate={{ width: isExpanded ? 360 : 240, height: isExpanded ? 280 : 140 }}
        transition={{ type: "spring", stiffness: 400, damping: 35 }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#f4efe6] via-transparent to-[#e8d9c2]" />

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="absolute inset-0 bg-[#f4efe6]" />
              <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                <motion.line x1="0%" y1="35%" x2="100%" y2="35%" className="stroke-[#3d2f2a]/25" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.2 }} />
                <motion.line x1="0%" y1="65%" x2="100%" y2="65%" className="stroke-[#3d2f2a]/25" strokeWidth="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8, delay: 0.3 }} />
                <motion.line x1="30%" y1="0%" x2="30%" y2="100%" className="stroke-[#3d2f2a]/20" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.4 }} />
                <motion.line x1="70%" y1="0%" x2="70%" y2="100%" className="stroke-[#3d2f2a]/20" strokeWidth="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6, delay: 0.5 }} />
                {[20, 50, 80].map((y, index) => (
                  <motion.line key={`h-${index}`} x1="0%" y1={`${y}%`} x2="100%" y2={`${y}%`} className="stroke-[#3d2f2a]/10" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }} />
                ))}
                {[15, 45, 55, 85].map((x, index) => (
                  <motion.line key={`v-${index}`} x1={`${x}%`} y1="0%" x2={`${x}%`} y2="100%" className="stroke-[#3d2f2a]/10" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }} />
                ))}
              </svg>

              {[
                "top-[40%] left-[10%] w-[15%] h-[20%]",
                "top-[15%] left-[35%] w-[12%] h-[15%]",
                "top-[70%] left-[75%] w-[18%] h-[18%]",
                "top-[20%] right-[10%] w-[10%] h-[25%]",
              ].map((classes, index) => (
                <motion.div
                  key={classes}
                  className={`absolute rounded-none border border-[#96836d]/20 bg-[#96836d]/25 ${classes}`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: 0.5 + index * 0.08 }}
                />
              ))}

              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                initial={{ scale: 0, y: -20 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 20, delay: 0.3 }}
              >
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" className="drop-shadow-lg">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#947451" />
                  <circle cx="12" cy="9" r="2.5" fill="#faf7f2" />
                </svg>
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#faf7f2] via-transparent to-transparent opacity-60" />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div className="absolute inset-0 opacity-[0.04]" animate={{ opacity: isExpanded ? 0 : 0.04 }} transition={{ duration: 0.3 }}>
          <svg width="100%" height="100%" className="absolute inset-0">
            <defs>
              <pattern id="cream-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" className="stroke-[#3d2f2a]" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cream-grid)" />
          </svg>
        </motion.div>

        <div className="relative z-10 flex h-full flex-col justify-between p-5">
          <div className="flex items-start justify-between">
            <motion.svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#947451]" animate={{ opacity: isExpanded ? 0 : 1, filter: isHovered ? "drop-shadow(0 0 8px rgba(148,116,81,0.35))" : "drop-shadow(0 0 4px rgba(148,116,81,0.2))" }} transition={{ duration: 0.3 }}>
              <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
              <line x1="9" x2="9" y1="3" y2="18" />
              <line x1="15" x2="15" y1="6" y2="21" />
            </motion.svg>
            <motion.div className="flex items-center gap-1.5 border border-[#d4c4ad] bg-white/40 px-2 py-1" animate={{ scale: isHovered ? 1.05 : 1 }} transition={{ duration: 0.2 }}>
              <div className="h-1.5 w-1.5 rounded-full bg-[#947451]" />
              <span className="text-[10px] font-medium uppercase tracking-wide text-[#96836d]">Locație</span>
            </motion.div>
          </div>

          <div className="space-y-1">
            <motion.h3 className="text-sm font-medium tracking-tight text-[#3d2f2a]" animate={{ x: isHovered ? 4 : 0 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
              {location}
            </motion.h3>
            <AnimatePresence>
              {isExpanded && (
                <motion.p className="font-mono text-xs text-[#96836d]" initial={{ opacity: 0, y: -10, height: 0 }} animate={{ opacity: 1, y: 0, height: "auto" }} exit={{ opacity: 0, y: -10, height: 0 }} transition={{ duration: 0.25 }}>
                  {coordinates}
                </motion.p>
              )}
            </AnimatePresence>
            <motion.div className="h-px bg-gradient-to-r from-[#947451]/70 via-[#c4a57c]/50 to-transparent" initial={{ scaleX: 0, originX: 0 }} animate={{ scaleX: isHovered || isExpanded ? 1 : 0.3 }} transition={{ duration: 0.4, ease: "easeOut" }} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
