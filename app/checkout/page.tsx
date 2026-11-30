"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { MODES, PAY, egp, item } from "@/lib/data";

export default function Checkout() {
  const { S, count, total, place, hydrated } = useStore();
  const router = useRouter();
  const [mode, setMode] = useState("cafe"), [pay, setPay] = useState("cod");
  const [useFree, setUseFree] = useState(false), [notify, setNotify] = useState(true);

  useEffect(() => { if (hydrated && !count && !S.o) router.replace("/menu"); }, [hydrated, count, S.o, router]);
  if (!count) return null;

  const canFree = S.free > 0 && Object.keys(S.cart).some((i) => item(i).d);
  const submit = () => { place({ mode, pay, useFree: useFree && canFree, notify }); router.push("/track"); };

  return (
    <div className="wrap max-w-[700px]">
      <h2>Checkout</h2>
      <h3 className="mb-4">How do you want your order?</h3>
      {MODES.map(([v, l]) => (
        <label key={v} className="opt"><input type="radio" name="m" checked={mode === v} onChange={() => setMode(v)} />{l}</label>
      ))}
      <h3 className="my-4">Payment</h3>
      {PAY.map(([v, l]) => (
        <label key={v} className="opt"><input type="radio" name="p" checked={pay === v} onChange={() => setPay(v)} />{l}</label>
      ))}
      {pay === "visa" && (<><input className="field" placeholder="Card number" /><input className="field" type="tel" placeholder="MM/YY  CVV" /></>)}
      {pay === "insta" && <p className="text-gr mb-3.5">Transfer to the Seldom InstaPay address shown after ordering.</p>}
      {pay === "wal" && <input className="field" type="tel" placeholder="Wallet mobile number" />}
      {canFree && (
        <label className="opt"><input type="checkbox" checked={useFree} onChange={(e) => setUseFree(e.target.checked)} />Use my free drink</label>
      )}
      <label className="opt"><input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} />Alert me when my order is ready</label>
      <p className="my-3.5"><b>Total {egp(total)}</b></p>
      <p className="lock mb-6">🎬 Your order video unlocks as soon as you confirm</p>
      <div><button className="btn btn-c" onClick={submit}>Place order</button></div>
    </div>
  );
}
