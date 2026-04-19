import { Button } from "@/components/ui/button";
import { ArrowRight, Mail } from "lucide-react";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden px-6 py-24 noise-overlay mesh-gradient hero-mesh">
      {/* Large decorative letter */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 0.03, x: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute -left-20 top-1/2 -translate-y-1/2 font-display text-[40rem] font-black text-foreground select-none pointer-events-none leading-none"
      >
        D
      </motion.div>

      {/* Animated gradient orbs */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-primary/20 via-primary/10 to-transparent rounded-full blur-3xl"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, delay: 0.3, ease: "easeOut" }}
        className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-gradient-to-tl from-purple-500/10 via-pink-500/5 to-transparent rounded-full blur-3xl"
      />

      <div className="container relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[70vh]">
          {/* Left content - offset */}
          <div className="lg:col-span-7 lg:col-start-1">
            {/* Small tag */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
            >
              <span className="inline-block px-5 py-2.5 rounded-full glass-card text-muted-foreground text-overline uppercase tracking-widest mb-8 shadow-soft">
                Full Stack Developer · Builder
              </span>
            </motion.div>

            {/* Main headline - dramatic sizing */}
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
              className="font-display text-[3.5rem] md:text-[5rem] lg:text-[7rem] text-foreground mb-4 tracking-tighter leading-[0.9]"
            >
              Dinesh
              <br />
              <span className="text-primary">Sahu</span>
            </motion.h1>

            {/* Tagline - offset right */}
            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
              className="text-body-lg md:text-xl text-muted-foreground max-w-md mb-12 leading-relaxed font-light lg:ml-16"
            >
              I design and build modern web platforms and AI-driven tools that scale to millions.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8, ease: [0.25, 0.4, 0.25, 1] }}
              className="flex flex-col sm:flex-row gap-4 lg:ml-16"
            >
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button variant="hero" size="lg" className="group shadow-elevated glow-hover !text-white" asChild>
                  <a href="#work">
                    View Work
                    <ArrowRight className="ml-1 transition-transform group-hover:translate-x-1" />
                  </a>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.98 }}>
                <Button variant="hero-outline" size="lg" className="glass-card" asChild>
                  <a href="#contact">
                    <Mail className="mr-1" />
                    Contact
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right side - floating stats */}
          <motion.div
            initial={{ opacity: 0, x: 50, y: 30 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: [0.25, 0.4, 0.25, 1] }}
            className="lg:col-span-4 lg:col-start-9 hidden lg:block"
          >
            <div className="relative">
              {/* Floating stat cards - stacked and offset */}
              <div className="glass-card rounded-2xl p-6 shadow-elevated border border-white/50 mb-4 ml-12">
                <div className="font-display text-display-sm text-foreground tracking-tight">100K+</div>
                <div className="text-caption text-muted-foreground">Users Served</div>
              </div>
              <div className="glass-card rounded-2xl p-6 shadow-card border border-white/50 -mt-2 mr-8">
                <div className="font-display text-display-sm text-foreground tracking-tight">25+</div>
                <div className="text-caption text-muted-foreground">Web Platforms</div>
              </div>
              <div className="glass-card rounded-2xl p-6 shadow-soft border border-white/50 -mt-2 ml-16">
                <div className="font-display text-headline text-primary tracking-tight">AWS</div>
                <div className="text-caption text-muted-foreground">+ Angular + Django</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator - offset left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="absolute bottom-12 left-12"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-3"
        >
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2 glass-card">
            <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
          </div>
          <span className="text-caption text-muted-foreground uppercase tracking-widest rotate-90 origin-left translate-x-4">
            Scroll
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
