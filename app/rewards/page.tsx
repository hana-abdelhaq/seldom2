"use client";
import Link from "next/link";
import Image from "next/image";
import Stamps from "@/components/Stamps";
import { useStore } from "@/lib/store";

const COLORS = ["#f5c542", "#e4572e", "#6b3e26", "#ffffff"];
const GOAL = 200;

export default function Rewards() {
  const { S } = useStore();
  const pct = Math.min(100, Math.round((S.pts / GOAL) * 100));

  return (
    <>
      {/* Hero with real photo */}
      <section className="relative min-h-[40vh] grid items-end overflow-hidden">
        <Image src="/images/rewards-hero.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
        <div className="relative p-6 md:p-14 text-white rise">
          <p className="uppercase tracking-widest text-sm opacity-80">Seldom Rewards</p>
          <h1 className="bg-white text-ink inline-block px-5 py-2 -rotate-2 mt-2">Every 6th drink is on us</h1>
        </div>
      </section>

      <div className="wrap">
        {/* Celebration */}
        {S.free > 0 && (
          <div className="relative overflow-hidden card !bg-ink text-white text-center pop mb-6">
            {Array.from({ length: 30 }, (_, i) => (
              <i
                key={i}
                className="confetti"
                style={{
                  left: `${(i * 37) % 100}%`,
                  background: COLORS[i % 4],
                  animationDelay: `${(i % 10) * 0.15}s`,
                  animationDuration: `${2.5 + (i % 5) * 0.4}s`,
                }}
              />
            ))}
            <h2>You earned a free drink!</h2>
            <p className="my-2">
              You have <b>{S.free}</b> free drink{S.free > 1 ? "s" : ""}. Apply it at checkout.
            </p>
            <Link href="/menu" className="btn btn-c">Claim it</Link>
          </div>
        )}

        {/* Stamps */}
        <div className="card rise">
          <h2>Your stamps</h2>
          <Stamps />
          {!S.free && (
            <p className="mt-4 text-gr">Place an order to earn a stamp. Make 6 orders to unlock a free drink.</p>
          )}
        </div>

        {/* Points */}
        <div className="card rise mt-6">
          <div className="flex justify-between items-baseline">
            <h3>Game points</h3>
            <span className="text-gr">{S.pts} / {GOAL}</span>
          </div>
          <div className="h-3 rounded-full bg-black/10 overflow-hidden my-3" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full rounded-full bg-ink bar" style={{ width: `${pct}%` }} />
          </div>
          <p className="text-gr">
            {S.pts >= GOAL ? "A free cookie is waiting for you!" : `${GOAL - S.pts} points to a free cookie.`}
          </p>
        </div>

        {/* What you can win */}
        <div className="grid md:grid-cols-2 gap-5 mt-6">
          {[
            ["/images/reward-drink.jpg", "Free drink", "Every 6 orders"],
            ["/images/reward-cookie.jpg", "Free cookie", "Every 200 points"],
          ].map(([src, t, d]) => (
            <div key={t} className="group relative aspect-[4/3] overflow-hidden rounded-2xl rise">
              <Image src={src} alt={t} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-0 p-4 text-white">
                <h3>{t}</h3>
                <p className="opacity-80">{d}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/menu" className="btn btn-c">Order now</Link>
        </div>
      </div>
    </>
  );
}