import Link from "next/link";
import { MENU } from "@/lib/data";
import MenuCard from "@/components/MenuCard";
import OrderVideo from "@/components/OrderVideo";

const steps = [
  ["Order", "From the cafe or from home"],
  ["Pay", "Cash, card, InstaPay, wallets or cashier"],
  ["Watch", "Your own order video, once confirmed"],
  ["Get alerted", "A bell and a live countdown"],
];

const perks = ["Baked fresh daily", "Watch your order being made", "Free drink every 6 orders"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[88vh] overflow-hidden grid items-end">
        <video
          className="absolute inset-0 size-full object-cover"
          src="/videos/hero.mp4"
          poster="/videos/hero.jpg"
          autoPlay muted loop playsInline preload="metadata"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
        <div className="relative p-6 md:p-14 text-left max-w-3xl">
          {/* <h1 className="bg-white inline-block px-[22px] py-2 -rotate-2 shadow-xl">
            STOP!<br />Don’t swipe
          </h1>
          <p className="my-5 text-xl md:text-2xl bg-ink text-white inline-block px-4 py-2 rounded-xl">
            Warm cookies, brownies and coffee, ordered from anywhere.
          </p> */}
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/menu" className="btn btn-c">Order now</Link>
            <a href="#steps" className="text-white underline underline-offset-4">How it works</a>
          </div>
        </div>
      </section>

      {/* Perks strip */}
      <section className="bg-ink text-white">
        <ul className="grid md:grid-cols-3 text-center text-sm md:text-base">
          {perks.map((p) => (
            <li key={p} className="py-4 border-b md:border-b-0 md:border-r border-white/15 last:border-0">
              {p}
            </li>
          ))}
        </ul>
      </section>

      {/* Product videos */}
      <section className="wrap max-w-none">
        <h2>Fresh out of the oven</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 mt-6">
          {MENU.slice(0, 4).map((m) => (
            <Link key={m.id} href="/menu" className="group relative overflow-hidden rounded-2xl">
              <OrderVideo
                id={m.id}
                controls={false}
                className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/70 to-transparent">
                <span className="bg-white px-3 py-1 text-sm inline-block -rotate-2">{m.n}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Best sellers */}
      <section className="wrap doodle max-w-none">
        <h2>A variety worth trying</h2>
        <div className="grid-auto">
          {MENU.slice(2, 6).map((m) => <MenuCard key={m.id} m={m} />)}
        </div>
        <div className="text-center mt-8">
          <Link href="/menu" className="btn">See full menu</Link>
        </div>
      </section>

      {/* How it works */}
      <section id="steps" className="wrap scroll-mt-16">
        <h2>This is your sign</h2>
        <div className="grid-auto">
          {steps.map(([t, d], i) => (
            <div key={t} className="card">
              <span className="text-5xl font-black opacity-20">0{i + 1}</span>
              <h3>{t}</h3>
              <p className="text-gr">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Rewards */}
      <section className="wrap">
        <div className="card !bg-ink text-white text-center">
          <h2>Order 6 times. Your next drink is free.</h2>
          <div className="flex justify-center gap-2 my-5 text-2xl" aria-hidden>
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className="size-10 grid place-content-center rounded-full border-2 border-dashed border-white/50">🍪</span>
            ))}
            <span className="size-10 grid place-content-center rounded-full bg-white">🎁</span>
          </div>
          <Link href="/rewards" className="btn btn-c">See rewards</Link>
        </div>
      </section>
    </>
  );
}