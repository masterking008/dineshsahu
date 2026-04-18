import ScrollReveal from "@/components/motion/ScrollReveal";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "Web & Tech Head",
    company: "E-Cell IIT Bombay",
    period: "2024 — Present",
    highlights: [
      "Built portals for national & international events",
      "Led 200+ student tech team",
      "Optimized cloud cost + security",
    ],
    featured: true,
  },
  {
    role: "Tech Lead",
    company: "Startup Projects",
    period: "2023 — 2024",
    highlights: [
      "Architected microservices infrastructure",
      "Implemented CI/CD pipelines",
      "Reduced deployment time by 70%",
    ],
    featured: false,
  },
  {
    role: "Full Stack Developer",
    company: "Freelance",
    period: "2022 — 2023",
    highlights: [
      "Delivered 15+ client projects",
      "Specialized in Angular & Django",
      "Built custom AI integrations",
    ],
    featured: false,
  },
];

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 px-6 relative noise-overlay overflow-hidden">
      {/* Diagonal background */}
      <div className="absolute top-0 left-0 w-2/3 h-full bg-secondary/30 -skew-x-6 origin-top-left" />
      
      {/* Background accents */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-primary/10 to-transparent rounded-full blur-3xl" />

      <div className="container max-w-6xl mx-auto relative z-10">
        {/* Editorial header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-6">
            <ScrollReveal>
              <span className="text-overline uppercase tracking-widest text-primary mb-4 block">
                Journey
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-display text-display-sm md:text-display text-foreground leading-[0.95] tracking-tighter">
                Experience
              </h2>
            </ScrollReveal>
          </div>
          
          <div className="lg:col-span-4 lg:col-start-9 flex items-end">
            <ScrollReveal delay={0.2}>
              <p className="text-body text-muted-foreground font-light">
                A journey of building, leading, and scaling products.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Overlapping cards layout */}
        <div ref={ref} className="relative">
          {/* Featured - large card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative z-30 md:w-2/3"
          >
            <div className="glass-card rounded-3xl p-10 border border-white/50 shadow-elevated">
              <span className="text-overline text-primary uppercase tracking-widest mb-2 block">Current Role</span>
              <span className="text-caption text-muted-foreground mb-4 block">{experiences[0].period}</span>
              <h3 className="font-display text-headline md:text-display-sm text-foreground mb-2 tracking-tight">
                {experiences[0].role}
              </h3>
              <p className="text-body text-primary mb-6 font-medium">{experiences[0].company}</p>
              <ul className="space-y-3">
                {experiences[0].highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                    <span className="text-body text-muted-foreground font-light">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Secondary cards - overlapping */}
          <div className="md:absolute md:right-0 md:top-20 md:w-1/2 space-y-4 mt-6 md:mt-0">
            {experiences.slice(1).map((exp, index) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, x: 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className={`relative ${index === 0 ? 'z-20' : 'z-10'}`}
              >
                <div className={`glass-card rounded-2xl p-6 border border-white/50 transition-all duration-300 hover:shadow-card ${index === 1 ? 'md:ml-8' : ''}`}>
                  <span className="text-caption text-muted-foreground mb-2 block">{exp.period}</span>
                  <h3 className="font-display text-title text-foreground mb-1 tracking-tight">{exp.role}</h3>
                  <p className="text-body-sm text-primary font-medium mb-3">{exp.company}</p>
                  <ul className="space-y-1">
                    {exp.highlights.slice(0, 2).map((highlight) => (
                      <li key={highlight} className="text-body-sm text-muted-foreground font-light">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
