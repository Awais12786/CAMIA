import ScrollReveal from "./ScrollReveal";

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-32 bg-surface">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
        <ScrollReveal direction="left" distance={40}>
          <div className="relative">
            <img
              alt="Camia Gavin - Marketing Portfolio   "
              className="w-full h-auto object-cover rounded-2xl shadow-xl"
              src="https://img.freepik.com/premium-photo/marketing-digital-technology-business-concept-uds_31965-305041.jpg?semt=ais_hybrid&w=740&q=80"
            />
          </div>
        </ScrollReveal>
        <div>
          <ScrollReveal>
            <h2 className="text-5xl md:text-8xl font-oswald text-primary mb-12 md:mb-16 tracking-tighter uppercase text-center lg:text-left">
              SERVICES
            </h2>
          </ScrollReveal>
          <div className="space-y-0">
            <ScrollReveal delay={0.1}>
              <a
                href="#contact"
                className="block w-full group py-6 md:py-12 border-t border-primary/10 flex justify-between items-center cursor-pointer"
              >
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">
                    Brand Strategy & Storytelling
                  </h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">
                    Crafting compelling brand narratives and product positionings that resonate with your target audiences.
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">
                  arrow_forward
                </span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <a
                href="#contact"
                className="block w-full group py-6 md:py-12 border-t border-primary/10 flex justify-between items-center cursor-pointer"
              >
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">
                    Global Marketing & Demand Gen
                  </h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">
                    Leading global marketing teams to drive volume growth through integrated campaigns, field sales enablement, and targeted ROI.
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">
                  arrow_forward
                </span>
              </a>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <a
                href="#contact"
                className="block w-full group py-6 md:py-12 border-t border-b border-primary/10 flex justify-between items-center cursor-pointer"
              >
                <div className="pr-4 md:pr-8">
                  <h4 className="text-2xl md:text-3xl font-oswald text-primary group-hover:text-secondary transition-colors uppercase leading-tight">
                    eCommerce & AI Tool Integration
                  </h4>
                  <p className="text-on-surface-variant mt-2 text-sm md:text-base">
                    Implementing GenAI workflows and direct-to-consumer digital ecosystems to improve speed to market and increase ROI.
                  </p>
                </div>
                <span className="material-symbols-outlined text-secondary text-3xl md:text-4xl rotate-45 transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 shrink-0">
                  arrow_forward
                </span>
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
