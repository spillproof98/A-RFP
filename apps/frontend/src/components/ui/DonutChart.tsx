import React, { useEffect, useState } from "react";

interface DonutProps {
  size?: number;
  progress: number;
  reverseGradient?: boolean;        // reverse color direction
  label?: string | null;            // custom inner label
}

export default function DonutChart({
  size = 80,
  progress,
  reverseGradient = false,
  label = null,
}: DonutProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  const strokeWidth = 8;
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;

  // Smooth animation on progress change
  useEffect(() => {
    let start = animatedProgress;
    let end = progress;
    let animationFrame: number;

    const duration = 500;
    const startTime = performance.now();

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const t = Math.min(1, elapsed / duration); // progress 0→1
      const value = start + (end - start) * t;

      setAnimatedProgress(value);

      if (t < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [progress]);

  const dash = (animatedProgress / 100) * c;

  // Dynamic colors based on progress
  const getColor = () => {
    if (progress >= 70) return "#00C853"; // green
    if (progress >= 40) return "#FFD600"; // yellow
    return "#D50000"; // red
  };

  const gradientStart = reverseGradient ? getColor() : "#6C5CE7";
  const gradientEnd   = reverseGradient ? "#6C5CE7" : getColor();

  // Tooltip formatting
  const tooltipLabel = label || `${Math.round(progress)}%`;

  return (
    <div className="relative group" style={{ width: size, height: size }}>
      {/* Tooltip */}
      <div className="
        absolute -top-8 left-1/2 -translate-x-1/2
        px-2 py-1 text-xs rounded bg-black text-white opacity-0
        group-hover:opacity-100 transition-opacity
      ">
        {tooltipLabel}
      </div>

      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id="donutGradient" x1="0" x2="1">
            <stop offset="0%" stopColor={gradientStart} />
            <stop offset="100%" stopColor={gradientEnd} />
          </linearGradient>
        </defs>

        <g transform={`translate(${size / 2}, ${size / 2})`}>
          <circle
            r={r}
            fill="none"
            stroke="#eef2f7"
            strokeWidth={strokeWidth}
          />
          <circle
            r={r}
            fill="none"
            stroke="url(#donutGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={`${dash} ${c - dash}`}
            transform="rotate(-90)"
          />
        </g>

        {/* Center label */}
        <text
          x="50%"
          y="50%"
          dominantBaseline="middle"
          textAnchor="middle"
          fontSize="12"
          fill="#0f172a"
          className="pointer-events-none"
        >
          {label || `${Math.round(progress)}%`}
        </text>
      </svg>
    </div>
  );
}
