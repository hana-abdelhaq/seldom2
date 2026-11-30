"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from "react";
import { DEMO, item } from "./data";

export type Order = {
  id: number; items: { id: string; q: number }[]; t: number; mode: string; pay: string;
  t0: number; dur: number; done: boolean;
};
type State = {
  u: { n: string; p: string } | null; st: number; pts: number; free: number;
  cart: Record<string, number>; hist: { id: number; n: string; t: number; d: string }[]; o: Order | null;
};
const init: State = { u: null, st: 0, pts: 0, free: 0, cart: {}, hist: [], o: null };

type Ctx = {
  S: State; hydrated: boolean; count: number; total: number;
  add: (id: string) => void; qt: (id: string, n: number) => void;
  place: (o: { mode: string; pay: string; useFree: boolean; notify: boolean }) => void;
  finish: () => void; addPts: (n: number) => void;
  signIn: (n: string, p: string) => void; signOut: () => void;
  toast: string; showToast: (t: string) => void;
  drawer: boolean; setDrawer: (v: boolean) => void;
};
const C = createContext<Ctx>(null!);
export const useStore = () => useContext(C);

function ring() {
  try {
    const a = new AudioContext();
    [0, 0.25, 0.5, 0.75].forEach((i) => {
      const o = a.createOscillator(), g = a.createGain();
      o.frequency.value = i % 0.5 ? 1100 : 880;
      o.connect(g); g.connect(a.destination);
      g.gain.setValueAtTime(0.25, a.currentTime + i);
      g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + i + 0.4);
      o.start(a.currentTime + i); o.stop(a.currentTime + i + 0.45);
    });
  } catch {}
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [S, setS] = useState<State>(init);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState("");
  const [drawer, setDrawer] = useState(false);
  const ref = useRef(S);
  ref.current = S;

  useEffect(() => {
    try { const raw = localStorage.getItem("seldom"); if (raw) setS({ ...init, ...JSON.parse(raw) }); } catch {}
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) localStorage.setItem("seldom", JSON.stringify(S)); }, [S, hydrated]);

  const showToast = useCallback((t: string) => {
    setToast(t); setTimeout(() => setToast(""), 1800);
  }, []);

  const count = Object.values(S.cart).reduce((a, b) => a + b, 0);
  const total = Object.entries(S.cart).reduce((a, [i, q]) => a + item(i).p * q, 0);

  const add = (id: string) => {
    setS((s) => ({ ...s, cart: { ...s.cart, [id]: (s.cart[id] || 0) + 1 } }));
    showToast(item(id).n + " added");
  };
  const qt = (id: string, n: number) =>
    setS((s) => {
      const cart = { ...s.cart, [id]: (s.cart[id] || 0) + n };
      if (cart[id] < 1) delete cart[id];
      return { ...s, cart };
    });

  const place: Ctx["place"] = ({ mode, pay, useFree, notify }) => {
    const s = ref.current;
    const items = Object.entries(s.cart).map(([id, q]) => ({ id, q }));
    const n = items.reduce((a, i) => a + i.q, 0);
    let t = items.reduce((a, i) => a + item(i.id).p * i.q, 0);
    let free = s.free;
    if (useFree) {
      const drinks = items.filter((i) => item(i.id).d).map((i) => item(i.id).p);
      if (drinks.length) { t -= Math.min(...drinks); free--; }
    }
    const o: Order = {
      id: 1042 + s.hist.length, items, t, mode, pay, t0: Date.now(), done: false,
      dur: (DEMO ? 30 + n * 5 : 300 + n * 120) * 1000,
    };
    setS({ ...s, o, cart: {}, free });
    if (notify && "Notification" in window) Notification.requestPermission();
  };

  const finish = () => {
    const s = ref.current, o = s.o;
    if (!o || o.done) return;
    let st = s.st + 1, free = s.free;
    if (st >= 6) { st = 0; free++; }
    const n = o.items.map((i) => item(i.id).n).join(", ");
    ref.current = { ...s, o: { ...o, done: true } }; // guard against double-fire
    setS({ ...s, st, free, o: { ...o, done: true },
      hist: [{ id: o.id, n, t: o.t, d: new Date().toLocaleDateString() }, ...s.hist] });
    ring();
    if ("Notification" in window && Notification.permission === "granted")
      new Notification("Seldom", { body: `Your order #${o.id} is ready!` });
  };

  const value: Ctx = {
    S, hydrated, count, total, add, qt, place, finish, toast, showToast, drawer, setDrawer,
    addPts: (n) => setS((s) => ({ ...s, pts: s.pts + n })),
    signIn: (n, p) => setS((s) => ({ ...s, u: { n, p } })),
    signOut: () => setS((s) => ({ ...s, u: null })),
  };
  return <C.Provider value={value}>{children}</C.Provider>;
}
