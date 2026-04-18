import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 px-6 border-t border-border/50 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/4 w-[300px] h-[100px] bg-primary/5 blur-3xl" />
      
      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          {/* Logo and tagline */}
          <div className="md:col-span-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="font-display text-display-sm text-foreground tracking-tighter mb-2 inline-block cursor-default"
            >
              DS
            </motion.div>
            <p className="text-body-sm text-muted-foreground">
              Building the future, one line at a time.
            </p>
          </div>

          {/* Center - Year */}
          <div className="md:col-span-4 text-center">
            <p className="text-caption text-muted-foreground">
              © {currentYear} Dinesh Sahu
            </p>
          </div>

          {/* Right - Made with */}
          <div className="md:col-span-4 md:text-right">
            <p className="text-caption text-muted-foreground">
              Designed & built with precision.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
