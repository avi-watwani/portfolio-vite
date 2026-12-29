import type { ReactNode } from "react";

const EXPERT = ["Node.js", "Express.js", "Ruby on Rails", "MySQL", "LLM integration"];

const ADVANCED = [
  {
    title: "Backend",
    skills: ["NestJS", "Python (Django)", "PHP (Laravel, CodeIgniter)", "RAG pipelines"],
  },
  { title: "Databases and APIs", skills: ["PostgreSQL", "MongoDB", "Firebase", "GraphQL"] },
  { title: "Cloud and DevOps", skills: ["AWS", "Docker", "Kubernetes", "GitHub Actions"] },
  { title: "Frontend", skills: ["Next.js", "JavaScript / TypeScript"] },
];

const FAMILIAR = ["React", "Supabase", "n8n workflows"];

const SKILL_TEXT = "text-xl font-semibold leading-snug";

function Level({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="grid gap-5 border-t-2 border-foreground pt-6 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
      <h3 className="font-display text-3xl font-normal leading-none">{name}</h3>
      {children}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28">
      <div className="wrap">
        <h2 className="heading">What I play best</h2>

        <div className="mt-12 space-y-12">
          <Level name="Expert">
            <ul className={`${SKILL_TEXT} flex flex-wrap gap-x-10 gap-y-2`}>
              {EXPERT.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Level>

          <Level name="Advanced">
            <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
              {ADVANCED.map((group) => (
                <div key={group.title}>
                  <h4 className="text-base font-normal text-muted-foreground">{group.title}</h4>
                  <ul className={`${SKILL_TEXT} mt-2 space-y-1.5`}>
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Level>

          <Level name="Familiar">
            <ul className={`${SKILL_TEXT} flex flex-wrap gap-x-10 gap-y-2`}>
              {FAMILIAR.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </Level>
        </div>
      </div>
    </section>
  );
}
