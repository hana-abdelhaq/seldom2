"use client";
import { useStore } from "@/lib/store";
import { egp, Item } from "@/lib/data";

export default function MenuCard({ m }: { m: Item }) {
  const { add } = useStore();
  return (
    <div className="card">
      <div className="art">{m.e}</div>
      <h3>{m.n}</h3>
      <p className="text-gr">{egp(m.p)}</p>
      <p className="lock my-2">🔒 Video after you order</p>
      <div><button className="btn btn-c mt-3" onClick={() => add(m.id)}>Add to cart</button></div>
    </div>
  );
}
