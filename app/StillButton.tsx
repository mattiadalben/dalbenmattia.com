"use client";

import { useRef, useState, type ComponentPropsWithoutRef } from "react";

type Props = ComponentPropsWithoutRef<"button"> & {
  sheet?: string;
  shots: number;
};

export default function StillButton({ sheet, shots, children, ...button }: Props) {
  const stack = useRef<HTMLSpanElement>(null);
  const [frame, setFrame] = useState(0);
  if (!sheet && frame !== 0) setFrame(0);
  // Slot zero is transparent, leaving the original cover visible.
  function show(index: number) {
    const strip = stack.current;
    if (!strip) return;
    strip.scrollTop = index * strip.clientHeight;
  }

  return (
    <button {...button} type="button" aria-keyshortcuts={sheet ? "ArrowUp ArrowDown" : undefined}
      onKeyDown={event => {
        if (!sheet || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return;
        event.preventDefault();
        show((frame + (event.key === "ArrowDown" ? 1 : shots)) % (shots + 1));
      }}
      onPointerMove={event => {
        if (!sheet || event.pointerType !== "mouse") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        const index = Math.floor((shots + 1) * (event.clientX - bounds.left) / bounds.width);
        show(Math.max(0, Math.min(shots, index)));
      }}
      onPointerLeave={event => { if (event.pointerType === "mouse") show(0); }}
      onBlur={() => show(0)}>
      {children}
      {sheet && <>
        <span className="still-stack" ref={stack} aria-hidden="true"
          onScroll={({ currentTarget: el }) => setFrame(Math.round(el.scrollTop / el.clientHeight))}>
          <span className="still" />
          {Array.from({ length: shots }, (_, index) => (
            <span className="still" key={index}>
              <img src={sheet} alt="" draggable={false} loading="lazy"
                style={{ objectPosition: `${100 * index / (shots - 1)}% center` }} />
            </span>
          ))}
        </span>
        <span className="still-index" aria-hidden="true">
          {Array.from({ length: shots + 1 }, (_, index) => (
            <span key={index} data-current={frame === index} />
          ))}
        </span>
      </>}
    </button>
  );
}
