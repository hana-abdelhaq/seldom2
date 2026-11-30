"use client";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";

const EMO = ["🍪", "🍫", "🥐", "☕", "🍰", "🍦"];

export default function Match() {
  const { addPts } = useStore();
  const [cards, setCards] = useState<string[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [done, setDone] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => { setCards(EMO.flatMap((x) => [x, x]).sort(() => Math.random() - 0.5)); }, []);

  const flip = (i: number) => {
    if (open.length > 1 || open.includes(i) || done.includes(i)) return;
    const n = [...open, i];
    setOpen(n);
    if (n.length < 2) return;
    setMoves((m) => m + 1);
    if (cards[n[0]] === cards[n[1]]) {
      const d = [...done, ...n];
      setDone(d); setOpen([]);
      if (d.length === cards.length) addPts(15);
    } else setTimeout(() => setOpen([]), 700);
  };

  const won = cards.length > 0 && done.length === cards.length;
  return (
    <div className="wrap">
      <h2>Menu match</h2>
      <p className="mb-4">{won ? `Done in ${moves} moves. +15 points!` : "Find all pairs."}</p>
      <div className="grid grid-cols-4 gap-3 max-w-[520px]">
        {cards.map((c, i) => {
          const show = open.includes(i) || done.includes(i);
          return (
            <button key={i} onClick={() => flip(i)}
              className={`aspect-square rounded-[20px] text-[44px] grid place-items-center ${show ? "bg-white text-ink border-2 border-ca" : "bg-ink text-white"}`}>
              {show ? c : "S"}
            </button>
          );
        })}
      </div>
    </div>
  );
}
