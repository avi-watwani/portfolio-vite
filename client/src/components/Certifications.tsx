const CERTIFICATIONS = [
  {
    title: "AWS Certified Developer, Associate",
    issuer: "Amazon Web Services, June 2025",
    description: "Developing and maintaining applications on the AWS platform.",
    url: "https://www.credly.com/badges/0b1dd0bd-d5af-402a-8469-b27a3596d33f",
    ribbon: "#d5301f",
  },
  {
    title: "Docker & Kubernetes",
    issuer: "Udemy, June 2025",
    description: "Containerization with Docker and orchestration with Kubernetes.",
    url: "https://ude.my/UC-ca67c19c-daa5-4247-b71f-8c224c16a472",
    ribbon: "#0a6f96",
  },
];

function Medal({ ribbon }: { ribbon: string }) {
  return (
    <svg viewBox="0 0 90 150" className="w-20 shrink-0 sm:w-24" aria-hidden="true">
      <path d="M12 0H38L56 78H34Z" fill={ribbon} />
      <path d="M78 0H52L34 78H56Z" fill={ribbon} />
      <path d="M65 0L45 78H40L60 0Z" fill="#fff" />
      <circle cx="45" cy="108" r="38" fill="#ffc629" />
      <circle cx="45" cy="108" r="29" fill="none" stroke="#082e40" strokeWidth="3" />
      <path
        d="M24 101q5.25-6 10.5 0t10.5 0 10.5 0 10.5 0M24 115q5.25-6 10.5 0t10.5 0 10.5 0 10.5 0"
        fill="none"
        stroke="#082e40"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="pb-20 lg:pb-28">
      <div className="wrap">
        <h2 className="heading">Certifications</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <article key={cert.title} className="flex gap-6">
              <Medal ribbon={cert.ribbon} />
              <div className="self-center">
                <h3 className="text-2xl leading-tight">{cert.title}</h3>
                <p className="mt-1 text-lg text-muted-foreground">{cert.issuer}</p>
                <p className="mt-2 text-lg">{cert.description}</p>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link mt-2 inline-block text-lg"
                  aria-label={`View certificate: ${cert.title}`}
                >
                  View certificate
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
