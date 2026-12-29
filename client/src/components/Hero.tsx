import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import KnightsTour from "@/components/KnightsTour";
import PoolWater, { type PoolHandle } from "@/components/PoolWater";
import { scrollToSection } from "@/lib/scroll-to-section";

export default function Hero() {
  const pool = useRef<PoolHandle>(null);
  const board = useRef<HTMLDivElement>(null);
  const lastWake = useRef({ x: 0, y: 0 });
  const [hasWater, setHasWater] = useState(false);

  const splash = useCallback((x: number, y: number) => pool.current?.splash(x, y, 1), []);

  // The knight drops into the pool as the page opens.
  useEffect(() => {
    const id = window.setTimeout(() => {
      const box = board.current?.getBoundingClientRect();
      if (box) splash(box.left + box.width * 0.8125, box.top + box.height * 0.9375);
    }, 500);
    return () => window.clearTimeout(id);
  }, [splash]);

  const leaveWake = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const { x, y } = lastWake.current;
    if (Math.hypot(e.clientX - x, e.clientY - y) < 110) return;
    lastWake.current = { x: e.clientX, y: e.clientY };
    pool.current?.splash(e.clientX, e.clientY, 0.3);
  };

  return (
    <section
      id="home"
      onPointerMove={leaveWake}
      className="relative isolate overflow-hidden bg-pool text-pool-ink"
    >
      <div className="absolute inset-0 -z-10">
        <PoolWater ref={pool} boardRef={board} onReady={setHasWater} />
      </div>

      <div className="wrap grid grid-cols-[minmax(0,1fr)] items-center gap-x-14 gap-y-12 pb-16 pt-28 lg:min-h-[100svh] lg:grid-cols-[minmax(0,1fr)_min(44vw,calc(100svh-17rem),33rem)] lg:pb-12 lg:pt-24">
        <div>
          <h1 className="font-display text-[min(22vw,9.5rem)] font-normal leading-[0.88] lg:text-[min(10.8vw,10.25rem)]">
            Avi
            <br />
            Watwani
          </h1>
          <p className="mt-8 max-w-[34rem] text-2xl font-semibold leading-snug">
            Software engineer in Mumbai, AWS certified. I build backends, web apps and AI
            features.
          </p>
          <p className="mt-4 max-w-[32rem] text-lg font-medium leading-relaxed">
            Off the clock it&apos;s chess, travel, swimming and music. This board has all four: the
            knight tours the pool, and every square plays a note.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              className="btn bg-float text-[#082e40]"
              onClick={() => scrollToSection("#projects")}
            >
              See my work
            </button>
            <button
              type="button"
              className="btn border-2 border-pool-ink"
              onClick={() => scrollToSection("#contact")}
            >
              Get in touch
            </button>
          </div>
        </div>

        <KnightsTour boardRef={board} painted={!hasWater} onLand={splash} />
      </div>
    </section>
  );
}
