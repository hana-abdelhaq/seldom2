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
    <nav className="sticky top-0 z-20 bg-cr flex flex-wrap items-center gap-x-5 gap-y-2 px-4 md:px-[5vw] py-3 md:py-3.5 border-b border-ln font-bold">
      <Link href="/home" className="flex-1">
        {noLogo ? (
          <span className="font-black text-2xl md:text-3xl">Seldom</span>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/logo.jpg" alt="Seldom" className="h-9 md:h-11" onError={() => setNoLogo(true)} />
        )}
      </Link>

      {/* mobile: second row, scrollable. md+: children flow into the nav row */}
      <div className="order-last md:order-none flex w-full md:w-auto md:contents items-center gap-5 overflow-x-auto whitespace-nowrap pb-1 md:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <Link href="/menu">Menu</Link>
        <Link href="/rewards">Rewards</Link>
        <Link href="/games">Games</Link>
        <Link href="/branches">Branches</Link>
        <Link href="/account">{S.u ? S.u.n : "Sign in"}</Link>
        {S.o && !S.o.done && <Link href="/track" className="text-ca">● My order</Link>}
      </div>

      <button className="btn btn-c" onClick={() => setDrawer(true)}>Cart ({count})</button>
    </nav>
  );
}