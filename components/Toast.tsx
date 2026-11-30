"use client";
import { useStore } from "@/lib/store";
export default function Toast() {
  const { toast } = useStore();
  return (
    <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-ink text-white px-6 py-3 rounded-full z-40 transition duration-300 ${toast ? "translate-y-0" : "translate-y-32"}`}>
      {toast}
    </div>
  );
}
