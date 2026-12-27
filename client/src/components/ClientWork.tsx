export default function ClientWork() {
  return (
    <section id="client-work" className="pb-20 lg:pb-28">
      <div className="wrap">
        <h2 className="heading">Built for clients</h2>
        <article className="deco-corner mt-12 grid overflow-hidden bg-[#0a6f96] text-white md:grid-cols-[2fr_3fr]">
          <div className="flex items-center justify-center bg-[#085a7b] p-10">
            <img src="/pulseone-logo.png" alt="" className="w-40 object-contain lg:w-52" />
          </div>
          <div className="p-6 pb-12 sm:p-10 lg:p-14">
            <p className="font-medium">E-commerce platform</p>
            <h3 className="mt-1 font-display text-4xl font-normal leading-none sm:text-5xl">
              PulseOne Pharmacy
            </h3>
            <p className="mt-4 max-w-[52ch] text-lg leading-relaxed">
              A full online store for a pharmacy brand, with product catalogue, cart and checkout
              for health and wellness products.
            </p>
            <p className="mt-3 font-medium">React, Firebase, Tailwind CSS</p>
            <a
              href="https://pulseone.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-lg font-semibold underline decoration-2 underline-offset-4 hover:decoration-4"
            >
              Visit the store
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
