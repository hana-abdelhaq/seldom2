"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";

const P = ["#c47f3e", "#e5322d", "#2f8f83", "#4b2a1d", "#f2d9b8", "#e8a0b4", "#f5c542", "#3b82c4"];

export default function Color() {
  const { addPts, showToast } = useStore();
  const [c, setC] = useState(P[0]);
  const [fill, setFill] = useState<string[]>(Array(5).fill("#fff"));
  const [saved, setSaved] = useState(false);
  const paint = (i: number) => setFill((f) => f.map((v, k) => (k === i ? c : v)));
  const common = { stroke: "#111", strokeWidth: 4, className: "cursor-pointer" };

  return (
    <div className="wrap">
      <h2>Colour the cone</h2>
      <div className="flex gap-2.5 mb-4">
        {P.map((x) => (
          <button key={x} aria-label={x} onClick={() => setC(x)}
            className={`size-11 rounded-full border-[3px] border-white ${c === x ? "shadow-[0_0_0_3px_#111]" : "shadow-[0_0_0_2px_#e8e2da]"}`}
            style={{ background: x }} />
        ))}
      </div>
      <svg viewBox="0 0 300 420" className="max-w-[360px] w-full bg-white rounded-3xl">
        <path d="M90 200h120l-30 190h-60z" fill={fill[0]} onClick={() => paint(0)} {...common} />
        <ellipse cx="150" cy="170" rx="85" ry="50" fill={fill[1]} onClick={() => paint(1)} {...common} />
        <ellipse cx="150" cy="120" rx="55" ry="40" fill={fill[2]} onClick={() => paint(2)} {...common} />
        <circle cx="150" cy="70" r="26" fill={fill[3]} onClick={() => paint(3)} {...common} />
        <rect x="95" y="260" width="110" height="60" fill={fill[4]} onClick={() => paint(4)} {...common} />
      </svg>
      <button className="btn btn-c mt-5" onClick={() => { if (!saved) { setSaved(true); addPts(5); showToast("Saved. +5 points"); } }}>
        Save (+5 points)
      </button>
    </div>
  );
}
