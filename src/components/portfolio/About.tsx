import { Users, Globe, Cloud, ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 px-6 relative noise-overlay overflow-hidden">
      {/* Asymmetric background shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/50 -skew-x-12 origin-top-right" />
      <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-primary/5 to-transparent rounded-full blur-3xl" />

      <div className="container max-w-6xl mx-auto relative z-10">
        {/* Editorial header - left aligned with large text */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-5">
            <ScrollReveal>
              <span className="text-overline uppercase tracking-widest text-primary mb-4 block">
                Who I Am
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-display text-display-sm md:text-display text-foreground leading-[0.95] tracking-tighter">
                About
                <br />
                <span className="text-muted-foreground/30">Me</span>
              </h2>
            </ScrollReveal>
          </div>
          
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <ScrollReveal delay={0.2}>
              <p className="text-body-lg text-muted-foreground leading-relaxed font-light max-w-lg">
                I'm a builder at heart — leading tech teams, architecting scalable cloud infrastructure, 
                and crafting products that serve hundreds of thousands of users. Currently driving innovation 
                as Web & Tech Head at E-Cell IIT Bombay.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Asymmetric stats layout */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
          }}
        >
          {/* Large featured stat */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="md:col-span-5 md:row-span-2"
          >
            <div className="group relative glass-card rounded-3xl p-10 h-full transition-all duration-500 hover:shadow-elevated border border-white/50 overflow-hidden">
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors duration-500" />
              <Users className="w-10 h-10 text-primary mb-6" />
              <div className="font-display text-[5rem] md:text-[6rem] text-foreground leading-none tracking-tighter mb-2">
                100K<span className="text-primary">+</span>
              </div>
              <div className="text-body text-muted-foreground">Users served across platforms</div>
            </div>
          </motion.div>

          {/* Stacked stats */}
          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="md:col-span-4"
          >
            <div className="group glass-card rounded-2xl p-8 transition-all duration-500 hover:shadow-card border border-white/50">
              <Globe className="w-8 h-8 text-foreground mb-4" />
              <div className="font-display text-display-sm text-foreground tracking-tight">25+</div>
              <div className="text-caption text-muted-foreground">Web Platforms Built</div>
            </div>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="md:col-span-3"
          >
            <div className="group glass-card rounded-2xl p-8 transition-all duration-500 hover:shadow-card border border-white/50 bg-foreground text-background">
              <Cloud className="w-8 h-8 text-primary-foreground mb-4" />
              <div className="font-display text-headline text-background tracking-tight">AWS</div>
              <div className="text-caption text-background/70">Cloud Expert</div>
            </div>
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="md:col-span-7 md:col-start-6"
          >
            <a href="#work" className="group glass-card rounded-2xl p-8 flex items-center justify-between transition-all duration-500 hover:shadow-card border border-white/50 cursor-pointer">
              <div>
                <div className="text-title text-foreground mb-1 group-hover:text-primary transition-colors">View my work</div>
                <div className="text-caption text-muted-foreground">See the projects I've built</div>
              </div>
              <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
