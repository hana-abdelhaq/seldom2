"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";

export default function Nav() {
  const path = usePathname();
  const { S, count, setDrawer } = useStore();
  const [noLogo, setNoLogo] = useState(false);
  if (path === "/") return null;
  return (
    <nav className="sticky top-0 z-20 bg-cr flex items-center gap-[22px] px-[5vw] py-3.5 border-b border-ln font-bold">
      <Link href="/home" className="flex-1">
        {noLogo ? (
          <span className="font-black text-3xl">Seldom</span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/logo.jpg" alt="Seldom" className="h-11" onError={() => setNoLogo(true)} />
        )}
      </Link>
      <Link href="/menu">Menu</Link>
      <Link href="/rewards">Rewards</Link>
      <Link href="/games">Games</Link>
      <Link href="/branches">Branches</Link>
      <Link href="/account">{S.u ? S.u.n : "Sign in"}</Link>
      {S.o && !S.o.done && <Link href="/track" className="text-ca">● My order</Link>}
      <button className="btn btn-c" onClick={() => setDrawer(true)}>Cart ({count})</button>
    </nav>
  );
}
