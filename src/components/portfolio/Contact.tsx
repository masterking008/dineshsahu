import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, ArrowUpRight, Instagram, Youtube, Twitter, Facebook } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/masterking008",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/xdineshsahu/",
  },
  {
    name: "X / Twitter",
    icon: Twitter,
    href: "https://x.com/xdineshsahu",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/xdineshsahu",
  },
  {
    name: "YouTube",
    icon: Youtube,
    href: "https://www.youtube.com/@iitb.astakun",
  },
  {
    name: "Facebook",
    icon: Facebook,
    href: "https://www.facebook.com/xdineshsahu",
  },
];

const Contact = () => {
  const gridRef = useRef(null);
  const gridInView = useInView(gridRef, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-32 px-6 relative noise-overlay overflow-hidden">
      {/* Diagonal accent */}
      <div className="absolute bottom-0 right-0 w-1/2 h-full bg-primary/5 skew-x-12 origin-bottom-right" />
      
      {/* Background gradient */}
      <div className="absolute bottom-0 left-0 w-[600px] h-[400px] bg-gradient-to-tr from-primary/10 to-transparent rounded-full blur-3xl" />

      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left side - Large CTA */}
          <div className="lg:col-span-6">
            <ScrollReveal>
              <span className="text-overline uppercase tracking-widest text-primary mb-4 block">
                Get in Touch
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="font-display text-display-sm md:text-display lg:text-display text-foreground mb-8 tracking-tighter leading-[0.95]">
                Let's build
                <br />
                <span className="text-muted-foreground/30">something</span>
                <br />
                meaningful.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-body-lg text-muted-foreground max-w-md mb-10 font-light">
                I'm always open to discussing new projects, creative ideas, or opportunities.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <motion.div
                whileHover={{ scale: 1.03, x: 5 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block"
              >
                <Button variant="hero" size="xl" className="group shadow-elevated glow !text-white" asChild>
                  <a href="mailto:dinesh@ecell.in">
                    <Mail className="mr-3" />
                    Get in Touch
                    <ArrowUpRight className="ml-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </Button>
              </motion.div>
            </ScrollReveal>
          </div>

          {/* Right side - Social grid */}
          <div className="lg:col-span-5 lg:col-start-8">
            <ScrollReveal delay={0.3}>
              <h3 className="text-overline uppercase tracking-widest text-muted-foreground mb-6">
                Connect with me
              </h3>
            </ScrollReveal>
            
            <motion.div
              ref={gridRef}
              className="grid grid-cols-2 gap-4"
              initial="hidden"
              animate={gridInView ? "visible" : "hidden"}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.06, delayChildren: 0.4 } },
              }}
            >
              {socialLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="group glass-card rounded-2xl p-5 flex flex-col gap-3 transition-all duration-300 hover:shadow-card border border-white/50 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <link.icon className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-body-sm text-foreground font-medium group-hover:text-primary transition-colors">{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-all" />
                  </div>
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
