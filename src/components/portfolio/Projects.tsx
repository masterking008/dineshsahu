import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    title: "Technical Support Portal",
    description: "Enterprise-grade support system serving 50K+ users with real-time ticketing and analytics.",
    tags: ["Angular", "Django", "PostgreSQL", "AWS"],
    size: "large",
    gradient: "from-blue-500/10 via-cyan-500/5 to-transparent",
  },
  {
    title: "DinsGPT AI Assistant",
    description: "Custom RAG-powered AI assistant with contextual understanding and multi-modal capabilities.",
    tags: ["Python", "RAG", "LLMs", "SDXL"],
    size: "medium",
    gradient: "from-purple-500/10 via-pink-500/5 to-transparent",
  },
  {
    title: "Real-Time Quiz Platform",
    description: "Live quiz system supporting 10K+ concurrent participants with sub-100ms latency.",
    tags: ["React", "WebSocket", "Redis", "Node.js"],
    size: "medium",
    gradient: "from-green-500/10 via-emerald-500/5 to-transparent",
  },
  {
    title: "E-Cell Web Infrastructure",
    description: "Complete digital infrastructure for India's largest student entrepreneurship cell.",
    tags: ["AWS", "Docker", "CI/CD", "CloudFront"],
    size: "large",
    gradient: "from-orange-500/10 via-amber-500/5 to-transparent",
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="work" className="py-32 px-6 relative mesh-gradient noise-overlay overflow-hidden">
      {/* Large decorative text */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 font-display text-[20rem] font-black text-foreground/[0.02] select-none pointer-events-none leading-none -rotate-90">
        WORK
      </div>

      <div className="container max-w-6xl mx-auto relative z-10">
        {/* Editorial header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-4">
            <ScrollReveal>
              <span className="text-overline uppercase tracking-widest text-primary mb-4 block">
                Portfolio
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-display text-display-sm md:text-display text-foreground leading-[0.95] tracking-tighter">
                Selected
                <br />
                Work
              </h2>
            </ScrollReveal>
          </div>
          
          <div className="lg:col-span-5 lg:col-start-6 flex items-end">
            <ScrollReveal delay={0.2}>
              <p className="text-body-lg text-muted-foreground leading-relaxed font-light">
                A curated collection of projects that showcase my expertise in building scalable, user-centric products.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Asymmetric masonry grid */}
        <div ref={ref} className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Project 1 - Large, spans more columns */}
          <motion.article
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7 group"
          >
            <div className={`relative glass-card rounded-3xl p-10 transition-all duration-500 hover:shadow-elevated border border-white/50 cursor-pointer h-full overflow-hidden`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${projects[0].gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />
              
              <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <ArrowUpRight className="w-8 h-8 text-primary" />
              </div>

              <div className="relative">
                <span className="text-overline text-primary uppercase tracking-widest mb-4 block">Featured</span>
                <h3 className="font-display text-headline md:text-display-sm text-foreground mb-4 group-hover:text-primary transition-colors tracking-tight">
                  {projects[0].title}
                </h3>
                <p className="text-body text-muted-foreground mb-8 leading-relaxed font-light max-w-md">
                  {projects[0].description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {projects[0].tags.map((tag) => (
                    <span key={tag} className="px-4 py-2 rounded-full bg-secondary/80 text-caption text-muted-foreground group-hover:bg-primary/10 group-hover:text-foreground transition-all">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* Project 2 - Stacked vertical */}
          <motion.article
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-5 group"
          >
            <div className={`relative glass-card rounded-3xl p-8 transition-all duration-500 hover:shadow-elevated border border-white/50 cursor-pointer h-full overflow-hidden`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${projects[1].gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />
              
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <ArrowUpRight className="w-6 h-6 text-primary" />
              </div>

              <div className="relative">
                <h3 className="font-display text-title text-foreground mb-3 group-hover:text-primary transition-colors tracking-tight pr-8">
                  {projects[1].title}
                </h3>
                <p className="text-body-sm text-muted-foreground mb-6 leading-relaxed font-light">
                  {projects[1].description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {projects[1].tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-lg bg-secondary/80 text-caption text-muted-foreground group-hover:bg-primary/10 transition-all">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* Project 3 */}
          <motion.article
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-5 md:col-start-1 group"
          >
            <div className={`relative glass-card rounded-3xl p-8 transition-all duration-500 hover:shadow-elevated border border-white/50 cursor-pointer h-full overflow-hidden`}>
              <div className={`absolute inset-0 bg-gradient-to-br ${projects[2].gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl`} />
              
              <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <ArrowUpRight className="w-6 h-6 text-primary" />
              </div>

              <div className="relative">
                <h3 className="font-display text-title text-foreground mb-3 group-hover:text-primary transition-colors tracking-tight pr-8">
                  {projects[2].title}
                </h3>
                <p className="text-body-sm text-muted-foreground mb-6 leading-relaxed font-light">
                  {projects[2].description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {projects[2].tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-lg bg-secondary/80 text-caption text-muted-foreground group-hover:bg-primary/10 transition-all">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* Project 4 - Large, offset */}
          <motion.article
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-7 group"
          >
            <div className={`relative rounded-3xl p-10 transition-all duration-500 hover:shadow-elevated border border-white/50 cursor-pointer h-full overflow-hidden bg-foreground text-background`}>
              <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <ArrowUpRight className="w-8 h-8 text-primary" />
              </div>

              <div className="relative">
                <span className="text-overline text-primary uppercase tracking-widest mb-4 block">Infrastructure</span>
                <h3 className="font-display text-headline md:text-display-sm text-background mb-4 group-hover:text-primary transition-colors tracking-tight">
                  {projects[3].title}
                </h3>
                <p className="text-body text-background/70 mb-8 leading-relaxed font-light max-w-md">
                  {projects[3].description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {projects[3].tags.map((tag) => (
                    <span key={tag} className="px-4 py-2 rounded-full bg-background/10 text-caption text-background/80 group-hover:bg-primary/20 transition-all">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
};

export default Projects;
