"use client";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/lib/store";

type Drop = { x: number; y: number; b: boolean };

export default function Catch() {
  const ref = useRef<HTMLCanvasElement>(null);
  const raf = useRef(0);
  const px = useRef(290);
  const { addPts } = useStore();
  const [msg, setMsg] = useState("Move your mouse, finger or arrow keys. Avoid the burnt ones.");

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") px.current -= 30;
      if (e.key === "ArrowRight") px.current += 30;
    };
    window.addEventListener("keydown", k);
    return () => { window.removeEventListener("keydown", k); cancelAnimationFrame(raf.current); };
  }, []);

  const move = (cx: number) => {
    const r = ref.current!.getBoundingClientRect();
    px.current = ((cx - r.left) / r.width) * 640 - 30;
  };

  const start = () => {
    cancelAnimationFrame(raf.current);
    const x = ref.current!.getContext("2d")!;
    const end = Date.now() + 30000;
    let sc = 0, it: Drop[] = [];
    const loop = () => {
      x.clearRect(0, 0, 640, 420);
      if (Math.random() < 0.04) it.push({ x: Math.random() * 600, y: -30, b: Math.random() < 0.2 });
      x.font = "40px serif";
      it.forEach((i) => { i.y += 4; x.fillText(i.b ? "🔥" : "🍪", i.x, i.y); });
      it = it.filter((i) => {
        if (i.y > 370 && i.y < 410 && i.x > px.current - 20 && i.x < px.current + 60) { sc += i.b ? -5 : 1; return false; }
        return i.y < 430;
      });
      x.fillText("☕", px.current, 410);
      x.fillStyle = "#111"; x.font = "bold 22px sans-serif";
      x.fillText(`Score ${sc}   Time ${Math.max(0, Math.ceil((end - Date.now()) / 1000))}`, 16, 30);
      if (Date.now() < end) raf.current = requestAnimationFrame(loop);
      else { const p = Math.max(0, sc); addPts(p); setMsg(`Time! Score ${sc}. +${p} points`); }
    };
    loop();
  };

  return (
    <div className="wrap">
      <h2>Catch the cookies</h2>
      <p className="mb-4">{msg}</p>
      <canvas ref={ref} width={640} height={420}
        className="w-full max-w-[640px] bg-sa rounded-3xl block touch-none mb-4"
        onMouseMove={(e) => move(e.clientX)} onTouchMove={(e) => move(e.touches[0].clientX)} />
      <button className="btn btn-c" onClick={start}>Start</button>
    </div>
  );
}
