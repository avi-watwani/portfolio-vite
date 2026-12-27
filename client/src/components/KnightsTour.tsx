import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Volume2Icon, VolumeXIcon } from "lucide-react";
import KnightMark from "@/components/KnightMark";
import { playSquare } from "@/lib/board-notes";
import {
  BOARD_SIZE,
  START_SQUARE,
  TOTAL_SQUARES,
  completeTour,
  legalMoves,
  squareName,
} from "@/lib/knights-tour";
import { cn } from "@/lib/utils";

const TOUR_STEP_MS = 190;

const centre = (sq: number) => ({
  x: (sq % BOARD_SIZE) + 0.5,
  y: Math.floor(sq / BOARD_SIZE) + 0.5,
});

type KnightsTourProps = {
  boardRef: RefObject<HTMLDivElement>;
  /** Paint the squares with CSS when the water shader isn't available. */
  painted: boolean;
  onLand: (clientX: number, clientY: number) => void;
};

export default function KnightsTour({ boardRef, painted, onLand }: KnightsTourProps) {
  const [path, setPath] = useState([START_SQUARE]);
  const [route, setRoute] = useState<number[] | null>(null);
  const [sound, setSound] = useState(true);
  const soundRef = useRef(sound);
  soundRef.current = sound;

  const moves = useMemo(() => legalMoves(path), [path]);
  const current = path[path.length - 1];
  const touring = route !== null;
  const finished = path.length === TOTAL_SQUARES;
  const stuck = !finished && moves.length === 0;

  const land = useCallback(
    (next: number[]) => {
      const sq = next[next.length - 1];
      setPath(next);
      if (soundRef.current) playSquare(sq);
      const box = boardRef.current?.getBoundingClientRect();
      if (box) {
        const { x, y } = centre(sq);
        onLand(box.left + (x / BOARD_SIZE) * box.width, box.top + (y / BOARD_SIZE) * box.height);
      }
    },
    [boardRef, onLand],
  );

  useEffect(() => {
    if (!route) return;
    if (path.length >= route.length) {
      setRoute(null);
      return;
    }
    const id = window.setTimeout(() => land(route.slice(0, path.length + 1)), TOUR_STEP_MS);
    return () => window.clearTimeout(id);
  }, [route, path, land]);

  const startTour = () => {
    const resumed = finished || stuck ? null : completeTour(path);
    if (resumed) {
      setRoute(resumed);
      return;
    }
    // This position can't be finished, so begin again from g1.
    const fresh = completeTour([START_SQUARE]);
    if (!fresh) return;
    setPath([START_SQUARE]);
    setRoute(fresh);
  };

  const reset = () => {
    setRoute(null);
    setPath([START_SQUARE]);
  };

  const status = finished
    ? "All 64 squares, each visited once."
    : stuck
      ? `No way out after ${path.length} squares. Try another route.`
      : path.length === 1
        ? "Pick a yellow float to jump to it."
        : `${path.length} of 64 squares visited.`;

  const { x, y } = centre(current);

  return (
    <div className="w-full">
      <div
        ref={boardRef}
        role="group"
        aria-label={`Knight's tour board. The knight is on ${squareName(current)}.`}
        className="relative grid aspect-square w-full grid-cols-8 grid-rows-8"
      >
        {Array.from({ length: TOTAL_SQUARES }, (_, sq) => {
          const dark = ((sq % BOARD_SIZE) + Math.floor(sq / BOARD_SIZE)) % 2 === 1;
          const legal = !touring && moves.includes(sq);
          const visited = path.includes(sq);
          return (
            <button
              key={sq}
              type="button"
              disabled={!legal}
              aria-label={legal ? `Jump to ${squareName(sq)}` : squareName(sq)}
              onClick={() => land([...path, sq])}
              className={cn(
                "group relative flex items-center justify-center focus-visible:z-10",
                legal && "cursor-pointer",
                painted && (dark ? "bg-[#057aa3]" : "bg-[#f3fdfb]"),
              )}
            >
              {visited && (
                <span className={cn("absolute inset-0", dark ? "bg-[#f5a524]/90" : "bg-[#ffd255]/85")} />
              )}
              {legal && (
                <span className="h-3/5 w-3/5 rounded-full border-[3px] border-[#082e40] bg-[#ffc629] opacity-95 transition-transform duration-200 group-hover:scale-125" />
              )}
            </button>
          );
        })}

        <svg
          viewBox={`0 0 ${BOARD_SIZE} ${BOARD_SIZE}`}
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <polyline
            points={path.map((sq) => `${centre(sq).x},${centre(sq).y}`).join(" ")}
            fill="none"
            stroke="#e93325"
            strokeWidth="0.09"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>

        <div
          className="pointer-events-none absolute h-[12.5%] w-[12.5%] -translate-x-1/2 -translate-y-1/2 transition-[left,top] duration-300 ease-out"
          style={{ left: `${(x / BOARD_SIZE) * 100}%`, top: `${(y / BOARD_SIZE) * 100}%` }}
        >
          <div key={path.length} className="knight-hop">
            <KnightMark className="knight-bob w-full scale-[1.22] drop-shadow-[0_8px_6px_rgba(3,36,52,0.45)]" />
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3 text-pool-ink">
        <button
          type="button"
          onClick={touring ? () => setRoute(null) : startTour}
          className="btn bg-pool-ink text-base text-[hsl(var(--pool))]"
        >
          {touring ? "Stop" : "Play the whole tour"}
        </button>
        {path.length > 1 && !touring && (
          <button type="button" onClick={reset} className="min-h-11 px-1 font-semibold underline decoration-2 underline-offset-4">
            Start over
          </button>
        )}
        <button
          type="button"
          onClick={() => setSound(!sound)}
          aria-pressed={sound}
          aria-label="Board sound"
          className="flex h-11 w-11 items-center justify-center rounded-full"
        >
          {sound ? <Volume2Icon className="h-6 w-6" /> : <VolumeXIcon className="h-6 w-6" />}
        </button>
        <p className="basis-full font-medium" aria-live={touring ? "off" : "polite"}>
          {status}
        </p>
      </div>
    </div>
  );
}
