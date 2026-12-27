import type { CSSProperties } from "react";
import { CAREER_START_YEAR, getYearsOfExperience, numberToWords } from "@/lib/time-in-words";

const TIMELINE_START = 2017;

type Lane = {
  title: string;
  place: string;
  dates: string;
  /** Decimal years, so June 2022 is 2022.42. Omit `to` for the present. */
  from: number;
  to?: number;
  points: string[];
  stack?: string[];
};

const LANES: Lane[] = [
  {
    title: "Freelance Software Engineer",
    place: "Independent",
    dates: "November 2025 to present",
    from: 2025.83,
    points: [
      "Built and launched full-stack e-commerce platforms for retail clients, including catalog, cart, checkout and Razorpay payments",
      "Own client engagements from requirements gathering through deployment and post-launch support",
      "Provide ongoing engineering for Gems inventory management software on a monthly contract: features, bug fixes and production maintenance",
      "Deploy and manage applications across Firebase, PostgreSQL, MongoDB and GCP",
    ],
    stack: ["Node.js", "Rust", "Next.js", "Vite", "MongoDB", "Firebase", "PostgreSQL", "GCP"],
  },
  {
    title: "Software Engineer",
    place: "HowNow Technologies Pvt. Ltd.",
    dates: "June 2022 to October 2025",
    from: 2022.42,
    to: 2025.83,
    points: [
      "Engineered and optimized RESTful APIs, cutting average response times by 20% and improving backend–frontend integration across core features",
      "Architected and led a Mixpanel-based event tracking and analytics solution that improved feature adoption by 35%",
      "Built reusable middleware modules and backend utilities, reducing development effort by 30%",
      "Integrated Gemini LLM APIs into backend services, handling prompt design, response validation, retries and errors",
      "Built a RAG pipeline with embeddings and vector search that gives grounded responses with source attribution",
      "Built high-throughput ingestion pipelines for third-party providers, improving data accuracy by 70% with almost no manual intervention",
    ],
    stack: ["Ruby on Rails", "Python", "MySQL", "MongoDB", "GraphQL", "Gen AI", "GitHub Actions", "Mixpanel"],
  },
  {
    title: "B.E. Computer Engineering",
    place: "Vivekanand Education Society's Institute of Technology, Chembur, Mumbai",
    dates: "2017 to 2021",
    from: 2017,
    to: 2021,
    points: [
      "Graduated with a CGPA of 8.10, focused on algorithms, data structures, software engineering principles and modern web technologies",
    ],
  },
];

export default function Experience() {
  const today = new Date();
  const now = today.getFullYear() + today.getMonth() / 12;
  const position = (year: number) =>
    `${(((year - TIMELINE_START) / (now - TIMELINE_START)) * 100).toFixed(2)}%`;

  return (
    <section id="experience" className="bg-pool py-20 text-pool-ink lg:py-28">
      <div className="wrap">
        <h2 className="heading">
          Over {numberToWords(getYearsOfExperience(CAREER_START_YEAR))} years in the fast lane
        </h2>
        <p className="mt-5 text-xl font-medium">
          Each lane rope runs from {TIMELINE_START} to today. The red floats mark my time there.
        </p>

        <ol className="mt-14 space-y-14">
          {LANES.map((lane) => (
            <li key={lane.title}>
              <div
                className="rope"
                aria-hidden="true"
                style={
                  {
                    "--from": position(lane.from),
                    "--to": position(lane.to ?? now),
                  } as CSSProperties
                }
              />
              <div className="mt-8 grid gap-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
                <div>
                  <h3 className="font-display text-3xl font-normal leading-tight">{lane.title}</h3>
                  <p className="mt-2 text-lg font-semibold leading-snug">{lane.place}</p>
                  <p className="mt-1 text-lg">{lane.dates}</p>
                </div>
                <div className="max-w-[68ch] text-lg">
                  <ul className="list-disc space-y-2.5 pl-5 marker:text-rope">
                    {lane.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  {lane.stack && <p className="mt-5 font-semibold">{lane.stack.join(", ")}</p>}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
