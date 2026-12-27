import { cn } from "@/lib/utils";

type Level = "Expert" | "Advanced" | "Familiar";

/** Like a score's dynamics: the better I know it, the louder it's set. */
const VOLUME: Record<Level, string> = {
  Expert: "font-display text-4xl sm:text-5xl lg:text-6xl",
  Advanced: "text-2xl font-semibold sm:text-3xl",
  Familiar: "text-xl text-muted-foreground",
};

const GROUPS: { title: string; skills: [string, Level][] }[] = [
  {
    title: "Backend",
    skills: [
      ["Node.js", "Expert"],
      ["Express.js", "Expert"],
      ["Ruby on Rails", "Expert"],
      ["LLM integration", "Expert"],
      ["NestJS", "Advanced"],
      ["Python (Django)", "Advanced"],
      ["PHP (Laravel, CodeIgniter)", "Advanced"],
      ["RAG pipelines", "Advanced"],
    ],
  },
  {
    title: "Databases and APIs",
    skills: [
      ["MySQL", "Expert"],
      ["MongoDB", "Advanced"],
      ["Firebase", "Advanced"],
      ["PostgreSQL", "Advanced"],
      ["GraphQL", "Advanced"],
      ["Supabase", "Familiar"],
    ],
  },
  {
    title: "Cloud and DevOps",
    skills: [
      ["AWS", "Advanced"],
      ["GitHub Actions", "Advanced"],
      ["Docker", "Advanced"],
      ["Kubernetes", "Advanced"],
      ["n8n workflows", "Familiar"],
    ],
  },
  {
    title: "Frontend",
    skills: [
      ["Next.js", "Advanced"],
      ["JavaScript / TypeScript", "Advanced"],
      ["React", "Familiar"],
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="wrap">
        <h2 className="heading">What I play loudest</h2>
        <p className="mt-6 flex flex-wrap items-baseline gap-x-5 gap-y-1">
          <span className="text-xl">Size shows how well I know it:</span>
          {(Object.keys(VOLUME) as Level[]).map((level) => (
            <span key={level} className={cn(VOLUME[level], level === "Expert" && "!text-4xl")}>
              {level.toLowerCase()}
            </span>
          ))}
        </p>

        <div className="mt-14 space-y-12">
          {GROUPS.map((group) => (
            <div key={group.title} className="grid gap-4 border-t-2 border-foreground pt-6 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-16">
              <h3 className="text-xl">{group.title}</h3>
              <ul className="flex flex-wrap items-baseline gap-x-8 gap-y-3">
                {group.skills.map(([name, level]) => (
                  <li key={name} className={cn("relative leading-tight", VOLUME[level])}>
                    {name}
                    <span className="sr-only">, {level}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
