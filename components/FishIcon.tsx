import type { Fish } from "@/lib/content";

export default function FishIcon({ color, scale, shape = "fish" }: Pick<Fish, "color" | "scale" | "shape">) {
  return (
    <svg viewBox="0 0 160 70" aria-hidden="true">
      <g transform={`translate(80 35) scale(${scale}) translate(-50 0)`}>
        {shape === "shrimp" ? (
          <>
            <path d="M4 0c10-18 40-22 62-12 14 6 22 18 30 30-12-6-20-10-30-8-22 4-46 6-62-10z" fill={color} />
            <g stroke={color} strokeWidth="2" fill="none">
              <path d="M6-2q-20-20-6-30M8 0q-26-6-18-26" />
            </g>
            <g stroke="#0003" strokeWidth="2">
              <path d="M30-14v18M46-15v18M62-11v16" />
            </g>
            <circle cx="14" cy="-6" r="3" fill="#123" />
          </>
        ) : (
          <>
            <path d="M0 0c22-22 62-22 84 0-22 22-62 22-84 0z" fill={color} />
            <path d="M80 0l20-15v30z" fill={color} opacity=".8" />
            <path d="M30-14q14-10 26 0" stroke="#0003" fill="none" strokeWidth="3" />
            <circle cx="16" cy="-3" r="3.2" fill="#123" />
            {shape === "whiskers" && (
              <g stroke="#3a3a3a" strokeWidth="1.6" fill="none">
                <path d="M3 2q-14 4-20 14M3 0q-16-2-24 6M3-2q-14-8-20-18" />
              </g>
            )}
          </>
        )}
      </g>
    </svg>
  );
}
