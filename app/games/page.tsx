import Link from "next/link";
import Image from "next/image";

const G = [
  ["catch", "Catch the cookies", "Catch the falling cookies before they hit the floor."],
  ["match", "Menu match", "Match the menu items in as few moves as you can."],
  ["color", "Colour the cone", "Colour the ice cream cone your own way."],
];

export default function Games() {
  return (
    <>
      <section className="relative min-h-[35vh] grid items-end overflow-hidden">
        <Image src="/images/games-hero.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
        <div className="relative p-6 md:p-14 text-white rise">
          <p className="uppercase tracking-widest text-sm opacity-80">Seldom Games</p>
          <h1 className="bg-white text-ink inline-block px-5 py-2 -rotate-2 mt-2">Play. Earn. Eat.</h1>
        </div>
      </section>

      <div className="wrap">
        <div className="grid-auto">
          {G.map(([h, t, d], i) => (
            <Link
              key={h}
              href={`/games/${h}`}
              className="group card !p-0 overflow-hidden rise transition-transform duration-300 hover:-translate-y-1"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={`/images/game-${h}.jpg`}
                  alt={t}
                  fill
                  sizes="(min-width:768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3>{t}</h3>
                <p className="text-gr my-2">{d}</p>
                <span className="btn btn-c">Play</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="card !bg-ink text-white text-center mt-8 rise">
          <h2>Points add up to real treats</h2>
          <p className="my-2">200 points = a free cookie.</p>
          <Link href="/rewards" className="btn btn-c">See rewards</Link>
        </div>
      </div>
    </>
  );
}