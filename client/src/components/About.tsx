import { CAREER_START_YEAR, yearsAgoInWords } from "@/lib/time-in-words";

const CARD_DETAILS = [
  ["Based in", "Mumbai, India"],
  ["Working since", String(CAREER_START_YEAR)],
  ["Now", "Freelance"],
  ["Certified", "AWS Developer"],
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_27rem] lg:gap-20">
        <div>
          <h2 className="heading">I learned backend by jumping in</h2>
          <div className="mt-8 max-w-[62ch] space-y-5 text-xl leading-relaxed">
            <p>
              It began {yearsAgoInWords(CAREER_START_YEAR)} at HowNow Technologies, an e-learning
              startup, where I went headfirst into backend development. Curiosity turned into a
              passion for building systems that power real learning experiences.
            </p>
            <p>
              Countless lines of code and plenty of late-night debugging later, I&apos;m at home in
              Ruby on Rails, Node.js, Python, MySQL, MongoDB and AWS. I like hard problems, clear
              communication and working in agile teams.
            </p>
          </div>
          <a
            href="/Avi-Watwani-Resume.pdf"
            download="Avi-Watwani-Resume.pdf"
            className="text-link mt-8 inline-block text-xl"
          >
            Download my resume (PDF)
          </a>
        </div>

        {/* A swimming-club member's pass. */}
        <div className="deco-corner mx-auto w-full max-w-md overflow-hidden bg-[#0a6f96] text-white lg:rotate-2">
          <div className="flex items-end gap-4 px-6 pt-7 sm:gap-5">
            <img
              src="/avi-watwani-photo.png"
              alt="Avi Watwani"
              width={430}
              height={515}
              className="aspect-[4/5] w-28 sm:w-36 rounded-sm border-4 border-white object-cover object-top"
            />
            <p className="pb-1 font-display text-[clamp(1.4rem,7.4vw,1.9rem)] leading-none sm:text-4xl">
              Avi
              <br />
              Watwani
            </p>
          </div>
          <div className="rope mt-7" style={{ "--to": "100%" } as React.CSSProperties} />
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 px-6 pb-9 pt-6">
            {CARD_DETAILS.map(([term, detail]) => (
              <div key={term}>
                <dt className="text-sm text-[#c9eef4]">{term}</dt>
                <dd className="text-lg font-semibold leading-snug">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
