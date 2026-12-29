import { scrollToSection } from "@/lib/scroll-to-section";

const SERVICES = [
  {
    title: "AI features that cite their sources",
    text: "Search, assistants and answers grounded in your own content, built into the product you already have.",
    proof:
      "At HowNow I built a RAG pipeline with source attribution and put Gemini into production backend services.",
  },
  {
    title: "Backends that respond faster",
    text: "New APIs, slow endpoints, third-party integrations and data pipelines, in Node.js, Rails or Python.",
    proof: "My API work at HowNow cut average response times by 20%.",
  },
  {
    title: "Steady hands after launch",
    text: "Features, fixes and production maintenance on a monthly contract, so your product keeps moving.",
    proof: "I do this today for a Gems inventory management system.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-float py-20 text-[#082e40] lg:py-28">
      <div className="wrap">
        <h2 className="heading">Hire me for</h2>
        <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-14">
          {SERVICES.map(({ title, text, proof }) => (
            <div key={title}>
              <h3 className="font-display text-3xl font-normal leading-tight">{title}</h3>
              <p className="mt-4 text-lg leading-relaxed">{text}</p>
              <p className="mt-4 text-lg font-semibold leading-snug">{proof}</p>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-6">
          <button
            type="button"
            className="btn bg-[#082e40] text-white"
            onClick={() => scrollToSection("#contact")}
          >
            Tell me about your project
          </button>
          <p className="max-w-[46ch] text-lg font-medium leading-snug">
            I work remotely from Mumbai. My morning is Sydney&apos;s afternoon, my afternoon is
            London&apos;s morning, and my evening is New York&apos;s morning.
          </p>
        </div>
      </div>
    </section>
  );
}
