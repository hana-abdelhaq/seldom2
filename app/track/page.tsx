"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import OrderVideo from "@/components/OrderVideo";
import { item } from "@/lib/data";

const LABELS = ["Order received", "Brewing and baking", "Adding chocolate sauce", "Ready for you"];
const AT = [0, 0.05, 0.55, 1];

export default function Track() {
  const { S, hydrated, finish } = useStore();
  const router = useRouter();
  const [now, setNow] = useState(() => Date.now());
  const [tab, setTab] = useState(0);
  const o = S.o;

  useEffect(() => { const i = setInterval(() => setNow(Date.now()), 400); return () => clearInterval(i); }, []);
  useEffect(() => {
    if (!hydrated) return;
    if (!o) router.replace("/menu");
    else if (o.done) router.replace("/ready");
    else if (o.t0 + o.dur <= now) finish();
  }, [hydrated, o, now, router, finish]);

  if (!o || o.done) return null;
  const l = Math.max(0, o.t0 + o.dur - now), p = 1 - l / o.dur, s = Math.ceil(l / 1000);

  return (
    <div className="wrap">
      <p className="lock">Order #{o.id}</p>
      <h2 className="mt-2.5">Your order is being made</h2>
      <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
        <div className="card">
          <div className="size-[230px] rounded-full grid place-items-center mx-auto mb-5" style={{ background: `conic-gradient(var(--color-ca) ${p * 100}%, var(--color-sa) 0)` }}>
            <div className="size-[190px] rounded-full bg-white grid place-content-center text-[50px] font-black">
              {Math.floor(s / 60)}:{String(s % 60).padStart(2, "0")}
            </div>
          </div>
          {LABELS.map((t, i) => {
            const done = i < 3 ? p >= AT[i + 1] : p >= 1;
            const on = i === 0 || p >= AT[i] * 0.999;
            return (
              <div key={t} className={`step ${done ? "dn" : on ? "on" : ""}`}><b>{done ? "✓" : i + 1}</b>{t}</div>
            );
          })}
          <p className="text-gr mt-3">We will ring a bell when it is ready.</p>
        </div>
        <div>
          <div>
            {o.items.map((i, k) => (
              <button key={i.id} className={`tab ${k === tab ? "on" : ""}`} onClick={() => setTab(k)}>{item(i.id).n}</button>
            ))}
          </div>
          <OrderVideo id={o.items[tab].id} />
          <p className="text-gr my-2.5">🎬 Unlocked for order #{o.id}: one video per item you ordered.</p>
        </div>
      </div>
      <h2 className="mt-10">Play while you wait</h2>
      <div className="flex gap-3 flex-wrap">
        <Link href="/games/catch" className="btn btn-c">Catch the cookies</Link>
        <Link href="/games/match" className="btn btn-c">Menu match</Link>
        <Link href="/games/color" className="btn btn-c">Colour the cone</Link>
      </div>
    </div>
  );
}
