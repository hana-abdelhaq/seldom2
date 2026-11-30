"use client";
import { useState } from "react";
import { item } from "@/lib/data";

export default function OrderVideo({
  id,
  className = "vid",
  controls = true,
}: {
  id: string;
  className?: string;
  controls?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const m = item(id);

  if (failed)
    return (
      <div className={`${className} grid place-content-center text-center bg-white`}>
        <span className="bob block text-[90px]">{m.e}</span>
        <p>
          {m.n} is being made.
          {process.env.NODE_ENV === "development" && (
            <><br />Add public/videos/{id}.webm to play the real barista video.</>
          )}
        </p>
      </div>
    );

  return (
    <video
      key={id}
      className={className}
      src={`/videos/${id}.webm`}
      autoPlay muted loop playsInline preload="metadata"
      controls={controls}
      onError={() => setFailed(true)}
    />
  );
}