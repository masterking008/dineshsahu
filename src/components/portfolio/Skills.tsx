import ScrollReveal from "@/components/motion/ScrollReveal";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    category: "Frontend",
    skills: ["Angular", "React", "TypeScript", "Tailwind CSS"],
    offset: "ml-0",
  },
  {
    category: "Backend",
    skills: ["Django", "Node.js", "Python", "PostgreSQL"],
    offset: "ml-12 md:ml-24",
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS EC2", "S3", "SES", "Docker", "CI/CD"],
    offset: "ml-4 md:ml-12",
  },
  {
    category: "AI & ML",
    skills: ["RAG Systems", "LLMs", "SDXL", "Prompt Engineering"],
    offset: "ml-8 md:ml-32",
  },
  {
    category: "Leadership",
    skills: ["Product Design", "Team Management", "Architecture", "Strategy"],
    offset: "ml-0",
  },
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 px-6 relative mesh-gradient noise-overlay overflow-hidden">
      {/* Large decorative text */}
      <div className="absolute left-0 bottom-0 font-display text-[15rem] font-black text-foreground/[0.02] select-none pointer-events-none leading-none">
        SKILLS
      </div>

      <div className="container max-w-6xl mx-auto relative z-10">
        {/* Asymmetric header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-24">
          <div className="lg:col-span-5 lg:col-start-2">
            <ScrollReveal>
              <span className="text-overline uppercase tracking-widest text-primary mb-4 block">
                Capabilities
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-display text-display-sm md:text-display text-foreground leading-[0.95] tracking-tighter">
                Skills &
                <br />
                <span className="text-primary">Expertise</span>
              </h2>
            </ScrollReveal>
          </div>
          
          <div className="lg:col-span-4 lg:col-start-8 flex items-end">
            <ScrollReveal delay={0.2}>
              <p className="text-body-lg text-muted-foreground leading-relaxed font-light">
                Technologies and capabilities I bring to every project.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Staggered, offset skill rows */}
        <div ref={ref} className="space-y-10">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, x: catIndex % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className={category.offset}
            >
              {/* Category Label */}
              <h3 className="text-overline text-muted-foreground uppercase tracking-widest mb-4">
                {category.category}
              </h3>

              {/* Skills Pills - horizontal scroll on mobile */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: catIndex * 0.1 + skillIndex * 0.05 }}
                    whileHover={{
                      scale: 1.08,
                      y: -3,
                      transition: { duration: 0.2 },
                    }}
                    className="px-6 py-3 rounded-2xl glass-card border border-white/50 text-body text-foreground transition-all duration-300 hover:shadow-card hover:border-primary/30 cursor-default font-medium"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
