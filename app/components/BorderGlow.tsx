"use client";

import { useCallback, useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import "./BorderGlow.css";

type GlowStyle = CSSProperties & Record<`--${string}`, string | number>;

type BorderGlowProps = {
  children: ReactNode;
  className?: string;
  edgeSensitivity?: number;
  glowColor?: string;
  backgroundColor?: string;
  borderRadius?: number;
  glowRadius?: number;
  glowIntensity?: number;
  coneSpread?: number;
  animated?: boolean;
  colors?: string[];
  fillOpacity?: number;
};

function parseHSL(hslStr: string) {
  const match = hslStr.match(/([\d.]+)\s*([\d.]+)%?\s*([\d.]+)%?/);
  if (!match) return { h: 268, s: 88, l: 72 };
  return { h: Number(match[1]), s: Number(match[2]), l: Number(match[3]) };
}

function buildGlowVars(glowColor: string, intensity: number) {
  const { h, s, l } = parseHSL(glowColor);
  const base = `${h}deg ${s}% ${l}%`;
  const opacities = [100, 60, 50, 40, 30, 20, 10];
  const keys = ["", "-60", "-50", "-40", "-30", "-20", "-10"];
  const vars: GlowStyle = {};
  opacities.forEach((opacity, index) => {
    vars[`--glow-color${keys[index]}`] = `hsl(${base} / ${Math.min(opacity * intensity, 100)}%)`;
  });
  return vars;
}

const positions = ["80% 55%", "69% 34%", "8% 6%", "41% 38%", "86% 85%", "82% 18%", "51% 4%"];
const keys = ["--gradient-one", "--gradient-two", "--gradient-three", "--gradient-four", "--gradient-five", "--gradient-six", "--gradient-seven"] as const;
const colorMap = [0, 1, 2, 0, 1, 2, 1] as const;

function buildGradientVars(colors: string[]) {
  const vars: GlowStyle = {};
  positions.forEach((position, index) => {
    const color = colors[Math.min(colorMap[index], colors.length - 1)];
    vars[keys[index]] = `radial-gradient(at ${position}, ${color} 0px, transparent 50%)`;
  });
  vars["--gradient-base"] = `linear-gradient(${colors[0]} 0 100%)`;
  return vars;
}

function animateValue({ start = 0, end = 100, duration = 1000, delay = 0, onUpdate, onEnd }: {
  start?: number;
  end?: number;
  duration?: number;
  delay?: number;
  onUpdate: (value: number) => void;
  onEnd?: () => void;
}) {
  const startAt = performance.now() + delay;
  const tick = () => {
    const progress = Math.min(Math.max((performance.now() - startAt) / duration, 0), 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    onUpdate(start + (end - start) * eased);
    if (progress < 1) requestAnimationFrame(tick);
    else onEnd?.();
  };
  window.setTimeout(() => requestAnimationFrame(tick), delay);
}

export default function BorderGlow({
  children,
  className = "",
  edgeSensitivity = 30,
  glowColor = "268 88 72",
  backgroundColor = "#100D19",
  borderRadius = 16,
  glowRadius = 30,
  glowIntensity = 0.8,
  coneSpread = 25,
  animated = false,
  colors = ["#8b5cf6", "#c084fc", "#6d28d9"],
  fillOpacity = 0.24,
}: BorderGlowProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const dx = x - centerX;
    const dy = y - centerY;
    const kx = dx === 0 ? Infinity : centerX / Math.abs(dx);
    const ky = dy === 0 ? Infinity : centerY / Math.abs(dy);
    const edge = Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
    let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;
    card.style.setProperty("--edge-proximity", (edge * 100).toFixed(3));
    card.style.setProperty("--cursor-angle", `${angle.toFixed(3)}deg`);
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!animated || !card) return;
    card.classList.add("sweep-active");
    card.style.setProperty("--cursor-angle", "110deg");
    animateValue({ duration: 700, onUpdate: (value) => card.style.setProperty("--edge-proximity", String(value)) });
    animateValue({ start: 110, end: 465, duration: 2400, onUpdate: (value) => card.style.setProperty("--cursor-angle", `${value}deg`) });
    animateValue({ start: 100, end: 0, delay: 1700, duration: 900, onUpdate: (value) => card.style.setProperty("--edge-proximity", String(value)), onEnd: () => card.classList.remove("sweep-active") });
  }, [animated]);

  const style: GlowStyle = {
    "--card-bg": backgroundColor,
    "--edge-sensitivity": edgeSensitivity,
    "--border-radius": `${borderRadius}px`,
    "--glow-padding": `${glowRadius}px`,
    "--cone-spread": coneSpread,
    "--fill-opacity": fillOpacity,
    ...buildGlowVars(glowColor, glowIntensity),
    ...buildGradientVars(colors),
  };

  return (
    <div ref={cardRef} onPointerMove={handlePointerMove} className={`border-glow-card ${className}`} style={style}>
      <span className="edge-light" />
      <div className="border-glow-inner">{children}</div>
    </div>
  );
}
