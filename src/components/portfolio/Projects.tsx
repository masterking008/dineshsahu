import { ArrowUpRight } from "lucide-react";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { motion } from "framer-motion";

const projects = [
  {
    title: "NextCo",
    subtitle: "AI Co-founder Matching Platform",
    description:
      "AI-based matchmaking platform built on 50+ data points from 70+ founder interviews. Structured pipelines across skills, goals & startup traits.",
    stats: [
      { label: "Match Success Rate", value: "40%" },
      { label: "Users", value: "150+" },
      { label: "Data Points", value: "50+" },
    ],
    tags: ["Django", "Angular", "AWS", "AI/ML", "PostgreSQL"],
    gradient: "from-blue-500/10 via-cyan-500/5 to-transparent",
    label: "Featured",
    live: "https://archive.ecell.in/25-26/nextco/",
    span: "lg",
  },
  {
    title: "MailBlastr",
    subtitle: "Mass Mailing Infrastructure",
    description:
      "Campaign management system with open/click/unsubscribe analytics, email validation & deduplication. Handles bulk sends via AWS SES + async workers.",
    stats: [
      { label: "Email Provider", value: "AWS SES" },
      { label: "Queue", value: "Celery + Redis" },
      { label: "Storage", value: "S3" },
    ],
    tags: ["AWS SES", "Celery", "Redis", "S3", "Django"],
    gradient: "from-orange-500/10 via-amber-500/5 to-transparent",
    label: "Infrastructure",
    live: "https://archive.ecell.in/25-26/mailblastr/",
    span: "sm",
  },
  {
    title: "Real-Time Quiz Platform",
    subtitle: "Live WebSocket Quiz Engine",
    description:
      "WebSocket-based live quiz system with real-time leaderboard, JWT auth & 60% reduction in REST calls.",
    stats: [
      { label: "Latency", value: "<100ms" },
      { label: "REST Reduction", value: "60%" },
    ],
    tags: ["Angular", "Django", "Socket.IO", "Node.js", "Redis"],
    gradient: "from-green-500/10 via-emerald-500/5 to-transparent",
    label: "Real-time",
    live: null,
    span: "sm",
  },
  {
    title: "DinsGPT",
    subtitle: "Offline AI Assistant",
    description:
      "Offline ChatGPT-like system with LLaMA 3, LLaVA image reasoning, RAG over PDFs & images, multi-user memory isolation, persona tuning & admin dashboard.",
    stats: [
      { label: "Model", value: "LLaMA 3" },
      { label: "Vision", value: "LLaVA" },
      { label: "Memory", value: "Per-user RAG" },
    ],
    tags: ["Python", "LLaMA 3", "LLaVA", "RAG", "ComfyUI"],
    gradient: "from-purple-500/10 via-pink-500/5 to-transparent",
    label: "AI",
    live: null,
    span: "lg",
  },
  {
    title: "ImageGen AI",
    subtitle: "DALL·E-like Image Generation",
    description:
      "Text-to-image, image-to-image, style transfer & inpainting. 40% faster generation with 90%+ prompt alignment.",
    stats: [
      { label: "Speed Gain", value: "40%" },
      { label: "Prompt Alignment", value: "90%+" },
    ],
    tags: ["SDXL", "ControlNet", "InstantID", "LoRA", "ComfyUI"],
    gradient: "from-pink-500/10 via-rose-500/5 to-transparent",
    label: "AI",
    live: null,
    span: "sm",
  },
  {
    title: "EMN — Eureka Mentorship Network",
    subtitle: "Mentorship Platform @ E-Cell",
    description:
      "End-to-end mentorship platform with automated scheduling, availability booking, feedback gating & email workflows via AWS SES.",
    stats: [
      { label: "Mentors", value: "300+" },
      { label: "Startups", value: "500+" },
    ],
    tags: ["Angular", "Django", "AWS SES", "PostgreSQL"],
    gradient: "from-cyan-500/10 via-teal-500/5 to-transparent",
    label: "Platform",
    live: "https://archive.ecell.in/25-26/emn/",
    span: "sm",
  },
];

const Projects = () => {
  return (
    <section id="work" className="py-32 px-6 relative mesh-gradient noise-overlay overflow-hidden">
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 font-display text-[20rem] font-black text-foreground/[0.02] select-none pointer-events-none leading-none -rotate-90">
        WORK
      </div>

      <div className="container max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-4">
            <ScrollReveal>
              <span className="text-overline uppercase tracking-widest text-primary mb-4 block">Portfolio</span>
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
                Platforms, AI systems & infrastructure built at scale — from IIT Bombay to production startups.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`group ${project.span === "lg" ? "md:col-span-2 xl:col-span-2" : ""}`}
            >
              <div className="relative glass-card rounded-2xl p-7 border border-white/50 hover:shadow-elevated transition-all duration-400 h-full overflow-hidden flex flex-col">
                {/* Hover gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none`} />

                <div className="relative flex flex-col h-full">
                  {/* Top row */}
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-overline px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-semibold uppercase tracking-widest">
                      {project.label}
                    </span>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg hover:bg-secondary transition-colors opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
                      </a>
                    )}
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-title text-foreground tracking-tight group-hover:text-primary transition-colors mb-1">
                    {project.title}
                  </h3>
                  <p className="text-caption text-muted-foreground mb-3">{project.subtitle}</p>

                  {/* Description */}
                  <p className="text-body-sm text-muted-foreground font-light leading-relaxed mb-5 flex-1">
                    {project.description}
                  </p>

                  {/* Stats */}
                  {project.stats.length > 0 && (
                    <div className="flex flex-wrap gap-4 mb-5 pb-5 border-b border-border">
                      {project.stats.map((stat) => (
                        <div key={stat.label}>
                          <div className="font-display text-headline-sm text-foreground tracking-tight">{stat.value}</div>
                          <div className="text-caption text-muted-foreground">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-lg bg-secondary text-caption text-muted-foreground group-hover:bg-primary/10 group-hover:text-foreground transition-all">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
