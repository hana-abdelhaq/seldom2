import Link from "next/link";
import { BRANCHES } from "@/lib/data";
export default function Branches() {
  return (
    <div className="wrap">
      <h2>Find Seldom near you</h2>
      <div className="grid-auto">
        {BRANCHES.map((b) => (
          <div key={b.n} className="card">
            <h3>{b.n}</h3><p className="text-gr mb-4">{b.a}</p>
            <Link href="/menu" className="btn btn-c">Order here</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
