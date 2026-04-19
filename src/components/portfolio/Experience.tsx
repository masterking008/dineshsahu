import ScrollReveal from "@/components/motion/ScrollReveal";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

type ExtraLink = { label: string; href: string };

type Experience = {
  role: string;
  company: string;
  period: string;
  type: string;
  link: string;
  description: string;
  highlights: string[];
  tags: string[];
  extraLink?: ExtraLink;
  extraLinks?: ExtraLink[];
};

const experiences: Experience[] = [
  {
    role: "Cofounder",
    company: "One9Founders",
    period: "Jan 2026 — Present",
    type: "Startup",
    link: "https://one9founders.com",
    description: "Building a startup ecosystem platform focused on co-founder matchmaking, founder discovery, and early-stage collaboration.",
    highlights: [
      "Leading product vision, design & full-stack execution",
      "Designed AI-based co-founder matching system with structured data pipelines (skills, goals, startup traits)",
      "Built scalable backend: founder profiles, matching pipelines, engagement flows",
      "Driving user onboarding, retention loops & network effects",
    ],
    tags: ["React", "Django", "AWS", "PostgreSQL"],
  },
  {
    role: "Software Developer",
    company: "Spokkn Pvt. Ltd.",
    period: "Jan 2026 — Present",
    type: "Full-time",
    link: "https://spokkn.com",
    description: "Built a production-grade mobile app (Android & iOS) from the ground up — live on Play Store.",
    highlights: [
      "Built entire React Native app architecture from scratch — live on Google Play Store",
      "Designed UI/UX flows, navigation systems & API integrations",
      "Optimized performance, responsiveness & rendering efficiency",
      "Handled real-world deployment challenges & component architecture",
    ],
    tags: ["React Native", "Django", "API Integration", "Android", "iOS"],
    extraLink: { label: "Play Store", href: "https://play.google.com/store/apps/details?id=com.spokkn.androidapp&hl=en" },
  },
  {
    role: "Web & Tech Head",
    company: "E-Cell IIT Bombay",
    period: "Mar 2025 — Dec 2025",
    type: "Leadership",
    link: "https://ecell.in",
    description: "Led the entire tech org of India's largest student entrepreneurship cell — 200+ developers, 25+ platforms, 100K+ users.",
    highlights: [
      "Built NextCo: AI co-founder matching on 50+ data points, 70+ founder interviews → 40% match success rate, 150+ users",
      "Built MailBlastr: AWS SES mass mailing with Celery + Redis + S3, campaign analytics (opens, clicks, unsubscribes)",
      "Built Real-Time Quiz Platform: WebSocket + Socket.IO, <100ms latency, 60% REST reduction",
      "Built EMN: mentorship platform with 300+ mentors, 500+ startups, automated scheduling & email workflows",
      "Migrated EC2 → Graviton (ARM), reduced AWS costs by 40%",
      "Set up CloudWatch monitoring + Lambda automation for SES shutdown logic",
    ],
    tags: ["Angular", "Django", "AWS", "WebSocket", "Celery", "Redis"],
    extraLinks: [
      { label: "E-Summit", href: "https://archive.ecell.in/25-26/esummit/" },
      { label: "EMN", href: "https://archive.ecell.in/25-26/emn/" },
      { label: "MailBlastr", href: "https://archive.ecell.in/25-26/mailblastr/" },
      { label: "NextCo", href: "https://archive.ecell.in/25-26/nextco/" },
    ],
  },
  {
    role: "Freelance Frontend Developer",
    company: "Novare Talent · RBS · Others",
    period: "Dec 2025 — Present",
    type: "Freelance",
    link: "#",
    description: "Designing and delivering production-ready UI systems for clients across industries.",
    highlights: [
      "Built SigHire platform for Novare Talent — modern hiring UI",
      "Built RBS website (Sunoj Labs) — responsive, production-deployed",
      "Converted business requirements into scalable UI architectures",
      "Worked directly with stakeholders on design & delivery",
    ],
    tags: ["React", "Angular", "Tailwind CSS"],
    extraLinks: [
      { label: "SigHire — Novare Talent", href: "https://www.novaretalent.com/sig-hire" },
      { label: "RBS Website", href: "https://sunoj-labs.vercel.app/" },
    ],
  },
  {
    role: "Full Stack Intern",
    company: "Fusion Cab",
    period: "2024",
    type: "Internship",
    link: "#",
    description: "Built core backend systems for a cab aggregation platform.",
    highlights: [
      "Designed fleet allocation algorithms with multi-zone logic",
      "Built PostgreSQL schema with 20+ models",
    ],
    tags: ["Django", "PostgreSQL", "Python"],
  },
  {
    role: "Full Stack Intern",
    company: "Foogfunction",
    period: "2024",
    type: "Internship",
    link: "#",
    description: "Built a HealthTech platform for dietician booking and food ordering.",
    highlights: [
      "Built dietician booking & food ordering flows",
      "Stack: React + Firebase",
    ],
    tags: ["React", "Firebase"],
  },
];

const typeColors: Record<string, string> = {
  Startup: "bg-purple-500/10 text-purple-600",
  "Full-time": "bg-blue-500/10 text-blue-600",
  Leadership: "bg-primary/10 text-primary",
  Freelance: "bg-green-500/10 text-green-600",
  Internship: "bg-orange-500/10 text-orange-600",
};

const Experience = () => {
  return (
    <section id="experience" className="py-32 px-6 relative noise-overlay overflow-hidden">
      <div className="absolute top-0 left-0 w-2/3 h-full bg-secondary/30 -skew-x-6 origin-top-left" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-primary/10 to-transparent rounded-full blur-3xl" />

      <div className="container max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="mb-20">
          <ScrollReveal>
            <span className="text-overline uppercase tracking-widest text-primary mb-4 block">Journey</span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display text-display-sm md:text-display text-foreground leading-[0.95] tracking-tighter mb-6">
              Experience
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="text-body text-muted-foreground font-light max-w-md">
              Building, leading, and scaling products — from IIT Bombay to startups.
            </p>
          </ScrollReveal>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border ml-[7px] hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={`${exp.role}-${exp.company}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="md:pl-10 relative"
              >
                <div className="absolute left-0 top-6 w-3.5 h-3.5 rounded-full border-2 border-primary bg-background hidden md:block" />

                <div className="glass-card rounded-2xl p-7 border border-white/50 hover:shadow-card transition-all duration-300">
                  {/* Top row */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className={`text-overline px-2.5 py-1 rounded-full text-[11px] font-semibold ${typeColors[exp.type]}`}>
                          {exp.type}
                        </span>
                        <span className="text-caption text-muted-foreground">{exp.period}</span>
                      </div>
                      <h3 className="font-display text-title text-foreground tracking-tight">{exp.role}</h3>
                      {exp.link !== "#" ? (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-body-sm text-primary font-medium hover:underline mt-0.5"
                        >
                          {exp.company}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-body-sm text-primary font-medium mt-0.5 block">{exp.company}</span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5 sm:max-w-[220px] sm:justify-end">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-1 rounded-lg bg-secondary text-caption text-muted-foreground">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-body-sm text-muted-foreground font-light mb-4 leading-relaxed">{exp.description}</p>

                  <ul className="space-y-2 mb-4">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-body-sm text-muted-foreground font-light">{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Extra links */}
                  {(exp.extraLink || exp.extraLinks) && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                      {exp.extraLink && (
                        <a
                          href={exp.extraLink.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-caption font-medium hover:bg-primary/20 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {exp.extraLink.label}
                        </a>
                      )}
                      {exp.extraLinks?.map((el) => (
                        <a
                          key={el.label}
                          href={el.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary text-muted-foreground text-caption font-medium hover:bg-primary/10 hover:text-primary transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          {el.label}
                        </a>
                      ))}
                    </div>
                  )}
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
