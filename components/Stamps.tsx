"use client";
import { useStore } from "@/lib/store";
export default function Stamps({ center }: { center?: boolean }) {
  const { S } = useStore();
  return (
    <div className={`stamps ${center ? "justify-center" : ""}`}>
      {Array.from({ length: 6 }, (_, i) => (
        <i key={i} className={i < S.st ? "on" : ""}>{i < S.st ? "✓" : i === 5 ? "FREE" : ""}</i>
      ))}
    </div>
  );
}
