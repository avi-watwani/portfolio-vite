import ProjectCard, { type ProjectCardProps } from "@/components/ProjectCard";
import { CDR_VIEWER_APP_STORE_URL } from "@/lib/cdr-viewer";
import { START_SQUARE, completeTour } from "@/lib/knights-tour";

const tourPoints = (completeTour([START_SQUARE]) ?? [])
  .map((sq) => `${(sq % 8) + 0.5},${Math.floor(sq / 8) + 0.5}`)
  .join(" ");

/** The finished tour: 64 squares, 63 jumps, no repeats. */
function TourDiagram() {
  return (
    <svg viewBox="-0.1 -0.1 8.2 8.2" className="h-full" aria-hidden="true">
      <rect width="8" height="8" fill="#f3fdfb" />
      {Array.from({ length: 64 }, (_, i) =>
        ((i % 8) + Math.floor(i / 8)) % 2 ? (
          <rect key={i} x={i % 8} y={Math.floor(i / 8)} width="1" height="1" fill="#43cadb" />
        ) : null,
      )}
      <polyline
        points={tourPoints}
        fill="none"
        stroke="#d5301f"
        strokeWidth="0.1"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** The long way round, and the shortcut. */
function ShortcutDiagram() {
  return (
    <svg viewBox="0 0 420 176" className="h-full max-w-full" fill="none" aria-hidden="true">
      <path
        d="M24 140C24 20 92 8 108 58s-34 92 14 96 40-128 92-132 20 122 72 120 26-104 68-104 42 40 42 102"
        stroke="#f3fdfb"
        strokeWidth="7"
        strokeDasharray="1 14"
        strokeLinecap="round"
      />
      <path d="M24 140H396" stroke="#082e40" strokeWidth="9" />
      <circle cx="24" cy="140" r="17" fill="#ffc629" stroke="#082e40" strokeWidth="6" />
      <circle cx="396" cy="140" r="17" fill="#d5301f" stroke="#082e40" strokeWidth="6" />
    </svg>
  );
}

const PROJECTS: ProjectCardProps[] = [
  {
    title: "Vyapro",
    category: "Mobile app",
    description:
      "GST billing, inventory and books for Indian small businesses. Invoices, parties, stock, receivables and reports, all from your phone.",
    stack: ["Android", "Expo", "React Native", "Firebase", "TypeScript"],
    link: { href: "/vyapro", label: "Visit the Vyapro page" },
    art: <img src="/vyapro-logo.png" alt="" className="h-40 w-40 rounded-[2.2rem]" />,
    className: "bg-[#ffc629] text-[#082e40] lg:col-span-7",
  },
  {
    title: "CDR View",
    category: "Mobile app",
    description:
      "Opens CorelDRAW .cdr files on iOS and Android and exports them to PDF or JPG. Clean and ad-free.",
    stack: ["iOS", "Android", "Expo", "React Native", "TypeScript"],
    link: { href: CDR_VIEWER_APP_STORE_URL, label: "Get it on the App Store" },
    art: <img src="/cdr-logo.png" alt="" className="h-40 w-40 rounded-[2.2rem]" />,
    className: "bg-[#c22d1f] text-white lg:col-span-5",
  },
  {
    title: "The Chess Website",
    category: "Full-stack web app",
    description:
      "Real-time chess over WebSockets. Create an account, challenge opponents, watch moves sync live and look back through your games.",
    stack: ["Next.js", "Node.js", "WebSockets", "Supabase"],
    link: { href: "https://chess-360.vercel.app", label: "Play a game" },
    art: <TourDiagram />,
    className: "bg-[#0b3a52] text-white lg:col-span-5",
  },
  {
    title: "URL Shortener",
    category: "AWS serverless app",
    description:
      "Lambda generates the short link, DynamoDB stores the mapping, API Gateway triggers it all, and a hosted zone gives it a domain of its own.",
    stack: ["AWS Lambda", "DynamoDB", "API Gateway"],
    link: { href: "https://itsurl.com", label: "Shorten a link" },
    art: <ShortcutDiagram />,
    className: "bg-[#43cadb] text-[#082e40] lg:col-span-7",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28">
      <div className="wrap">
        <h2 className="heading">Things I&apos;ve built</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
        <a
          href="https://github.com/avi-watwani"
          target="_blank"
          rel="noopener noreferrer"
          className="text-link mt-10 inline-block text-xl"
        >
          More projects on GitHub
        </a>
      </div>
    </section>
  );
}
