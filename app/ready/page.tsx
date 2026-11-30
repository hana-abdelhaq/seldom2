"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import Stamps from "@/components/Stamps";
import { READY_MSG } from "@/lib/data";

export default function Ready() {
  const { S, hydrated } = useStore();
  const router = useRouter();
  const [bits, setBits] = useState<{ l: number; c: string; d: number; w: number }[]>([]);
  const o = S.o;

  useEffect(() => {
    setBits(Array.from({ length: 60 }, (_, i) => ({
      l: Math.random() * 100, c: ["#c47f3e", "#2f8f83", "#f2d9b8", "#e5322d"][i % 4],
      d: 2 + Math.random() * 3, w: Math.random() * 1.5,
    })));
  }, []);
  useEffect(() => { if (hydrated && !o) router.replace("/home"); }, [hydrated, o, router]);
  if (!o) return null;

  return (
    <div className="min-h-[90vh] bg-ink text-white grid place-content-center text-center gap-4 overflow-hidden relative">
      <div className="bell">🔔</div>
      <h1>Your order is ready!</h1>
      <p className="text-[22px] text-sa">Order #{o.id}: {READY_MSG[o.mode]}</p>
      <Stamps center />
      <p>{S.st === 0 && S.free ? "You earned a free drink!" : `${6 - S.st} more orders = free drink`}</p>
      <div className="flex gap-3 justify-center">
        <Link href="/menu" className="btn btn-c">Order again</Link>
        <Link href="/account" className="btn btn-o !text-white !border-white">My rewards</Link>
      </div>
      {bits.map((b, i) => (
        <i key={i} className="cf" style={{ left: `${b.l}%`, background: b.c, animationDuration: `${b.d}s`, animationDelay: `${b.w}s` }} />
      ))}
    </div>
  );
}
