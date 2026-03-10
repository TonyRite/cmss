"use client";

interface WaveDecorationProps {
  className?: string;
  flip?: boolean;
  color?: string;
}

export default function WaveDecoration({
  className = "",
  flip = false,
  color = "#ffffff",
}: WaveDecorationProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""} ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="relative block w-full h-[60px] md:h-[80px] lg:h-[120px]"
      >
        <path
          d="M0,40 C120,100 240,0 360,50 C480,100 600,20 720,60 C840,100 960,10 1080,50 C1200,90 1320,30 1440,60 L1440,120 L0,120 Z"
          fill={color}
        />
        <path
          d="M0,60 C160,20 320,90 480,50 C640,10 800,80 960,40 C1120,0 1280,70 1440,40 L1440,120 L0,120 Z"
          fill={color}
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
