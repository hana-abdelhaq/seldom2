"use client";
import { useState } from "react";
import Stamps from "@/components/Stamps";
import { useStore } from "@/lib/store";
import { egp } from "@/lib/data";

export default function Account() {
  const { S, signIn, signOut, hydrated } = useStore();
  const [n, setN] = useState(""), [p, setP] = useState("");
  if (!hydrated) return null;
  if (!S.u)
    return (
      <div className="wrap max-w-[520px]">
        <h2>Join the Seldom club</h2>
        <label>Name</label>
        <input className="field" value={n} onChange={(e) => setN(e.target.value)} />
        <label>Mobile number</label>
        <input className="field" type="tel" value={p} onChange={(e) => setP(e.target.value)} />
        <button className="btn btn-c" onClick={() => n && signIn(n, p)}>Create account</button>
      </div>
    );
  return (
    <div className="wrap">
      <h2>Hi {S.u.n}</h2>
      <div className="card">
        <h3 className="mb-4">Loyalty card</h3>
        <Stamps />
        <p className="text-gr mt-3.5">Free drinks: {S.free} · Game points: {S.pts}</p>
      </div>
      <h2 className="mt-8">Order history</h2>
      {S.hist.length ? S.hist.map((h) => (
        <div key={h.id} className="flex justify-between items-center py-3 border-b border-ln gap-2">
          <span>#{h.id} {h.n}</span><span className="text-gr">{h.d}</span><b>{egp(h.t)}</b>
        </div>
      )) : <p className="text-gr">No orders yet.</p>}
      <button className="btn btn-o mt-6" onClick={signOut}>Sign out</button>
    </div>
  );
}
