import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const marqueeItems = [
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
  "PROFESSIONAL EXPERIENCE",
];

export default function FrameworkSection() {
  return (
    // Yahan pt-8 md:pt-12 kar diya gaya hai top padding kam karne k liye
    <section
      id="experience"
      className="pt-8 md:pt-12 pb-16 md:pb-32 bg-surface"
    >
      <div className="py-4 mb-12 md:mb-20 overflow-hidden">
        <motion.div
          className="flex whitespace-nowrap font-oswald text-2xl md:text-4xl uppercase text-primary items-center w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 150 }}
          style={{ willChange: "transform" }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="px-8">{item}</span>
              <span className="text-xl md:text-3xl opacity-50">•</span>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8">
        <div className="flex flex-col gap-16 md:gap-24 lg:gap-32 relative">
          {/* Card 1 - Smart Fit */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Smart Fit"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://www.webanchor.net/assets/images/seo-banner1.png"
                  />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    01
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  2020 - Present
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  3M  
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  Global Marketing Lead
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Leading global marketing operations for a $1.3B industrial B2B business, driving integrated campaigns and ecommerce portals.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2 - Jazz Side */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Jazz Side"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://img.freepik.com/premium-photo/business-woman-with-tablet-smile-research-ideas-inspiration-project-digital-marketing-agency-creative-female-designer-professional-mindset-web-design-with-tech-mockup-space_590464-173993.jpg?semt=ais_hybrid&w=740&q=80"
                  />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    02
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  2018 - 2020
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  3M COMPANY 
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  Global Mktg Manager
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Led global demand generation strategy and campaigns for construction and emergency response delivering average 10x ROI.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 3 - Thoughtworks */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Thoughtworks"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://img.freepik.com/free-photo/portrait-female-business-executive-holding-digital-tablet_1170-1123.jpg?semt=ais_hybrid&w=740&q=80"
                  />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    03
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  2015 - 2018
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  Corporate Brand Strategy
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  Content Strategist
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Developed thought leadership content driving brand awareness and managed agencies to produce leading industry videos resources.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 4 - Neoway */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Neoway"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://www.shutterstock.com/image-photo/creative-professional-office-portrait-smiling-600nw-2663999679.jpg"
                  />
                </div>
                <div className="absolute -left-4 md:-left-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    04
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center text-left lg:text-right">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  2024 - Present
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  Saunas
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  eCommerce Owner
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Founded an eCommerce drop-shipping retail store developing supplier partnerships and managing a fully remote content and media team.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 5 - Iguatemi S.A. */}
          <ScrollReveal>
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 relative z-10">
              <div className="w-full lg:w-5/12 group cursor-pointer relative">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/5] shadow-2xl">
                  <img
                    alt="Iguatemi S.A."
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://bitonlinelearn.com/images/course/1614663297Digital%20Marketing%20Professional%20Certification%20Training%20Course.jpg"
                  />
                </div>
                <div className="absolute -right-4 md:-right-6 top-6 md:top-10 w-16 h-16 md:w-20 md:h-20 bg-secondary-container rounded-full flex items-center justify-center border-4 border-surface shadow-lg z-20">
                  <span className="font-oswald text-primary text-2xl md:text-3xl">
                    05
                  </span>
                </div>
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="text-accent-pink font-bold uppercase tracking-widest mb-4 block text-sm md:text-base">
                  2012 - 2014
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-oswald text-primary mb-6 leading-tight uppercase">
                  New York University   
                </h3>
                <p className="text-primary font-bold mb-2 uppercase tracking-wide text-sm md:text-base">
                  Master of Science, Marketing   
                </p>
                <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
                  Advanced coursework in brand strategy and competitive strategy to implement evidence-based marketing models in global business.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
