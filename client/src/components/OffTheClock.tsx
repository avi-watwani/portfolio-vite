import type { ReactNode } from "react";

/** Travel-poster scenes, one per hobby. All share a 300 x 400 canvas. */
function Poster({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 300 400" className="block w-full" aria-hidden="true">
      {children}
    </svg>
  );
}

/** A rook standing in for a lighthouse on a chequered sea. */
function ChessPoster() {
  const rows = [300, 312, 330, 356, 400];
  return (
    <Poster>
      <rect width="300" height="400" fill="#c22d1f" />
      <path d="M150 128L330 60V190Z" fill="#ffc629" />
      <path d="M150 128L-30 60V190Z" fill="#ffc629" />
      <rect y="300" width="300" height="100" fill="#f3fdfb" />
      {rows.slice(0, -1).flatMap((top, r) =>
        Array.from({ length: 12 }, (_, c) => {
          if ((r + c) % 2) return null;
          const spread = (y: number) => 34 + (y - 300) * 0.62;
          const at = (col: number, y: number) => 150 + (col - 6) * spread(y);
          const bottom = rows[r + 1];
          return (
            <path
              key={`${r}-${c}`}
              d={`M${at(c, top)} ${top}H${at(c + 1, top)}L${at(c + 1, bottom)} ${bottom}H${at(c, bottom)}Z`}
              fill="#082e40"
            />
          );
        }),
      )}
      <path
        d="M100 84h24v18h14V84h24v18h14V84h24v42l-16 14 8 128 22 20v32H76v-32l22-20 8-128-6-14Z"
        fill="#f3fdfb"
      />
      <path d="M150 84h12v18h14V84h24v42l-16 14 8 128 22 20v32h-64Z" fill="#a9dfe8" />
      <circle cx="150" cy="122" r="11" fill="#ffc629" stroke="#082e40" strokeWidth="5" />
      <path d="M138 320v-34a12 12 0 0 1 24 0v34Z" fill="#082e40" />
    </Poster>
  );
}

/** Marine Drive at sunset, with a plane on its way out. */
function TravelPoster() {
  return (
    <Poster>
      <rect width="300" height="400" fill="#ffc629" />
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d="M150 236L136 -160H164Z"
          fill="#ffdc7a"
          transform={`rotate(${-80 + i * 20} 150 236)`}
        />
      ))}
      <circle cx="150" cy="236" r="62" fill="#d5301f" />
      <rect y="236" width="300" height="164" fill="#0a6f96" />
      <path d="M92 252h116M104 268h92M120 284h60" stroke="#ff8f7f" strokeWidth="7" strokeLinecap="round" />
      <path d="M300 214h-20v-16h-22v22h-20v-12h-18v28h80Z" fill="#082e40" />
      <path d="M300 236C190 246 128 300 118 400H300Z" fill="#f3fdfb" />
      <path d="M300 246C206 258 156 308 146 400H300Z" fill="#082e40" />
      <path d="M300 300C254 312 226 344 218 400" stroke="#ffc629" strokeWidth="5" strokeDasharray="16 12" fill="none" />
      <g transform="translate(92 92) rotate(-24)" fill="#082e40">
        <path d="M-58-7H34C52-7 62 0 62 4S52 12 34 12H-48Z" />
        <path d="M-6 4L-34 52H-18L22 4ZM-6 0L-24-36H-12L20 0ZM-44-4L-64-30H-52L-30-4Z" />
      </g>
    </Poster>
  );
}

/** Front crawl, seen from the high board. */
function SwimPoster() {
  return (
    <Poster>
      <rect width="300" height="400" fill="#43cadb" />
      <rect x="138" width="24" height="400" fill="#0a6f96" />
      {[36, 264].map((x, i) => (
        <line key={x} x1={x} x2={x} y1={i * 9} y2="400" stroke={i ? "#d5301f" : "#f3fdfb"} strokeWidth="16" strokeDasharray="15 4" />
      ))}
      <path
        d="M150 214C122 262 96 316 84 400H216C204 316 178 262 150 214Z"
        fill="#f3fdfb"
        opacity="0.55"
      />
      <path d="M150 236C136 290 128 340 124 400H176C172 340 164 290 150 236Z" fill="#f3fdfb" />
      <g stroke="#a9603c" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M172 178C196 158 192 118 176 86" strokeWidth="19" />
        <path d="M128 182C104 200 96 226 98 252" strokeWidth="19" />
      </g>
      <path d="M118 178C124 160 176 160 182 178L170 272H130Z" fill="#a9603c" />
      <path d="M130 268H170L174 304H153L150 292L147 304H126Z" fill="#082e40" />
      <ellipse cx="150" cy="142" rx="25" ry="30" fill="#d5301f" />
      <path d="M150 113V171" stroke="#f3fdfb" strokeWidth="6" />
    </Poster>
  );
}

/** A record setting over a sea of stave lines. */
function MusicPoster() {
  const wave = (y: number) =>
    `M-20 ${y}q42.5-26 85 0t85 0 85 0 85 0`;
  return (
    <Poster>
      <rect width="300" height="400" fill="#0b3a52" />
      <circle cx="150" cy="180" r="122" fill="#ffc629" />
      {[106, 92, 78, 64].map((r) => (
        <circle key={r} cx="150" cy="180" r={r} fill="none" stroke="#082e40" strokeWidth="5" />
      ))}
      <circle cx="150" cy="180" r="44" fill="#d5301f" />
      <circle cx="150" cy="180" r="8" fill="#0b3a52" />
      <path d="M-20 262q42.5-26 85 0t85 0 85 0 85 0V400H-20Z" fill="#0a6f96" />
      {[262, 288, 314, 340, 366].map((y) => (
        <path key={y} d={wave(y)} fill="none" stroke="#f3fdfb" strokeWidth="5" />
      ))}
      <g fill="#ffc629" stroke="#ffc629" strokeWidth="6" transform="translate(0 40)">
        <ellipse cx="78" cy="314" rx="14" ry="10" transform="rotate(-20 78 314)" />
        <path d="M90 310V246L146 234V298" fill="none" />
        <path d="M90 250L146 238" strokeWidth="13" />
        <ellipse cx="134" cy="302" rx="14" ry="10" transform="rotate(-20 134 302)" />
        <ellipse cx="222" cy="340" rx="14" ry="10" transform="rotate(-20 222 340)" />
        <path d="M234 336V268" fill="none" />
      </g>
    </Poster>
  );
}

const HOBBIES = [
  {
    title: "Chess",
    text: "I like it enough to have built a website for it.",
    Scene: ChessPoster,
  },
  {
    title: "Travel",
    text: "Happiest with a boarding pass in my pocket.",
    Scene: TravelPoster,
  },
  {
    title: "Swimming",
    text: "The best place I know to think a bug through.",
    Scene: SwimPoster,
  },
  {
    title: "Music",
    text: "There is always something playing.",
    Scene: MusicPoster,
  },
];

export default function OffTheClock() {
  return (
    <section id="off-the-clock" className="bg-muted py-20 lg:py-28">
      <div className="wrap">
        <h2 className="heading">Off the clock</h2>
        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {HOBBIES.map(({ title, text, Scene }) => (
            <li key={title}>
              <div className="overflow-hidden rounded-md rounded-br-[3.5rem]">
                <Scene />
              </div>
              <h3 className="mt-5 font-display text-2xl font-normal leading-none sm:text-4xl">{title}</h3>
              <p className="mt-2 text-lg leading-snug">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
