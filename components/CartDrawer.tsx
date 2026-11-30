"use client";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import { egp, item } from "@/lib/data";

export default function CartDrawer() {
  const { S, qt, total, drawer, setDrawer } = useStore();
  const router = useRouter();
  const lines = Object.entries(S.cart);
  return (
    <aside className={`fixed right-0 top-0 h-full w-[min(400px,100%)] bg-white z-30 p-[26px] transition duration-300 shadow-[-10px_0_40px_#0003] overflow-auto ${drawer ? "translate-x-0" : "translate-x-[105%]"}`}>
      <h2 style={{ fontSize: 32 }}>Your cart</h2>
      {lines.length ? (
        <>
          {lines.map(([id, q]) => (
            <div key={id} className="flex justify-between items-center py-3 border-b border-ln gap-2">
              <span>{item(id).e} {item(id).n}</span>
              <span className="flex items-center gap-2">
                <button className="size-[30px] rounded-full bg-sa font-black" onClick={() => qt(id, -1)}>−</button>
                {q}
                <button className="size-[30px] rounded-full bg-sa font-black" onClick={() => qt(id, 1)}>+</button>
              </span>
              <b>{egp(item(id).p * q)}</b>
            </div>
          ))}
          <p className="my-[18px]"><b>Total {egp(total)}</b></p>
          <p className="lock mb-6">🔒 Your order video unlocks when you confirm</p>
          <div><button className="btn" onClick={() => { setDrawer(false); router.push("/checkout"); }}>Checkout</button></div>
        </>
      ) : (
        <p>Your cart is empty. Pick something warm from the menu.</p>
      )}
      <div className="mt-6"><button className="btn btn-o" onClick={() => setDrawer(false)}>Close</button></div>
    </aside>
  );
}
