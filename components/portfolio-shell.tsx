"use client";

import dynamic from "next/dynamic";
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Blocks,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  FolderGit2,
  GitBranch,
  Globe,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Menu,
  PanelsTopLeft,
  Phone,
  Radio,
  ShieldCheck,
  X,
} from "lucide-react";
import { AnimatePresence, motion, useScroll } from "framer-motion";

const HeroScene = dynamic(() => import("@/components/hero-scene"), {
  ssr: false,
  loading: () => (
    <div className="h-full min-h-[320px] w-full animate-pulse rounded-[2rem] bg-white/5" />
  ),
});

const SkillsScene = dynamic(() => import("@/components/skills-scene"), {
  ssr: false,
  loading: () => <div className="h-full w-full animate-pulse rounded-[2rem] bg-white/5" />,
});

const sectionIds = ["hero", "skills", "experience", "projects", "education", "contact"];

const navItems = [
  { label: "Intro", href: "#hero", id: "hero" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
];

const skills = [
  {
    title: "Frontend",
    icon: PanelsTopLeft,
    items: [
      "React.js",
      "Next.js 14",
      "Angular (18+)",
      "Tailwind CSS",
      "SCSS",
      "Bootstrap",
      "Vite",
      "Framer Motion",
    ],
  },
  {
    title: "Languages",
    icon: Blocks,
    items: ["TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    title: "Backend & APIs",
    icon: GitBranch,
    items: ["Node.js", "Next.js Server-Side", "REST APIs", "PostgreSQL", "Prisma ORM"],
  },
  {
    title: "State, Real-Time & AI",
    icon: Radio,
    items: [
      "Redux Toolkit",
      "NgRx",
      "RxJS",
      "Socket.IO",
      "SSE",
      "LiveKit",
      "OpenAI API",
      "RAG",
      "STT / TTS",
    ],
  },
  {
    title: "Performance & Accessibility",
    icon: ShieldCheck,
    items: [
      "Performance Optimization",
      "Code Splitting",
      "Lazy Loading",
      "Semantic HTML",
      "ARIA",
      "Keyboard Navigation",
      "Screen Reader Support",
    ],
  },
  {
    title: "Tools & Delivery",
    icon: FolderGit2,
    items: ["Git", "GitHub Actions", "GitLab CI/CD", "Azure DevOps", "Vercel", "Razorpay", "Google APIs"],
  },
];

const experience = [
  {
    company: "Vedhas Technology Solutions",
    role: "Frontend Developer",
    period: "Dec 2023 - Present",
    highlights: [
      "Built LeadPilot AI end-to-end (Next.js frontend + backend): embeddable voice/chat widget with LiveKit, OpenAI, SSE streaming, and RAG, turning visitor conversations into deduped CRM leads.",
      "Owned NgRx store architecture and REST API integration on Dubai RTA e-NOC (government portal), then independently maintained it for 3-4 months, including accessibility (ARIA, keyboard navigation, screen-reader support).",
      "Delivered production React, Next.js, and Angular applications across SaaS, healthcare, education, and government domains, with real-time (Socket.IO/SSE), RAG, and payment integrations.",
    ],
  },
];

const projects = [
  {
    title: "LeadPilot AI",
    subtitle: "AI Voice & Chat Lead-Generation Platform",
    description:
      "Built an embeddable chat and voice widget end-to-end (frontend and backend in Next.js), from first version to production. Cut voice response latency from ~7–8s to ~2–3s by chunking TTS playback, streamed responses over SSE, and integrated LiveKit + OpenAI for real-time voice. Added RAG over business knowledge and an idempotent conversation-to-CRM lead flow, with STT normalization for spoken emails and phone numbers.",
    tags: ["Next.js 14", "TypeScript", "LiveKit", "OpenAI API", "SSE", "RAG", "Prisma"],
    link: "https://leadpilotgrowth.com",
  },
  {
    title: "RTA e-NOC",
    subtitle: "Dubai Government Infrastructure Clearance Portal",
    description:
      "Owned NgRx store architecture and REST API integration during 10+ months of Angular development. Independently maintained the application for 3–4 months after the team moved off, fixing bugs while new features were built by another team. Delivered accessibility: keyboard navigation, skip-to-content, text resizing, TTS, high-contrast mode, and ARIA/semantic markup verified with screen readers.",
    tags: ["Angular", "NgRx", "RxJS", "REST APIs", "Accessibility"],
    link: "https://noc.rta.ae",
  },
  {
    title: "FretBox",
    subtitle: "Hostel & Campus Management SaaS",
    description:
      "Building and maintaining the Classroom Attendance and Monitoring module: dashboards, lecture management, scheduling, student profiles, leave management, and role-based views. Implemented attendance-correction and leave-review workflows with approval/rejection modals, plus face recognition and student registration UI with gallery/list/popup views. Built data-heavy screens with pagination, debounced search, bulk upload, and PDF/Excel exports.",
    tags: ["Angular 18", "TypeScript", "RxJS", "REST APIs"],
    link: "https://www.fretbox.in",
  },
  {
    title: "Smart Health Assist",
    subtitle: "Family Healthcare Platform (Web Portal)",
    description:
      "Built most of the frontend across dashboards, family management, appointments, doctor discovery, health records, and medicine purchase. Integrated REST APIs, Google location services, and Razorpay checkout with payment verification.",
    tags: ["React.js", "REST APIs", "Razorpay", "Google APIs"],
    link: "https://portal.smarthealthassist.com",
  },
  {
    title: "InternBox",
    subtitle: "Internship & Hiring Portal",
    description:
      "Developed the employer-side real-time chat frontend with live messaging, read receipts, and Socket.IO reconnection handling. Implemented file sharing with previews, REST API-based file upload, and notifications.",
    tags: ["React.js", "Socket.IO", "REST APIs"],
  },
  {
    title: "Thrivent / Rightwise Prep",
    subtitle: "US Ed-Tech Portal",
    description:
      "Co-led frontend development with a senior lead, building pages and authentication flows and configuring Vite. Built reusable design-system components including forms, modals, dashboards, and sidebars.",
    tags: ["React.js", "Vite", "SCSS"],
    link: "https://thrive.gratitudeinitiative.org",
  },
  {
    title: "Amplify Infra & Vibhu Venture",
    subtitle: "Construction Ops & VC Platform",
    description:
      "Developed GPS-based attendance, travel allowance, floor-wise planning, and multi-role dynamic forms in a legacy codebase (Amplify Infra). Built document management with upload/edit/delete, password protection, and folders, plus Framer Motion animations (Vibhu Venture Partners).",
    tags: ["React.js", "Redux", "Google APIs", "Framer Motion"],
    links: [
      { label: "Amplify", href: "https://amplifyinfra.com" },
      { label: "Vibhu", href: "https://vibhu.vc" },
    ],
  },
  {
    title: "TheShare",
    subtitle: "Local Network File Transfer (Personal Project)",
    description:
      "Built a WeTransfer-style app for laptop–phone transfers over a local network, with QR-code pairing, two-way drag-and-drop, and transfer progress.",
    tags: ["Next.js 14", "Tailwind CSS", "Socket.IO"],
    link: "https://theshare.vercel.app",
  },
];

const contactLinks = [
  {
    label: "Email",
    href: "mailto:chandanswarnakar13@gmail.com",
    icon: Mail,
    value: "chandanswarnakar13@gmail.com",
  },
  {
    label: "Phone",
    href: "#resume",
    icon: Phone,
    value: "Available in resume",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/chandanswarnakar",
    icon: Linkedin,
    value: "linkedin.com/in/chandanswarnakar",
  },
  {
    label: "GitHub",
    href: "https://github.com/its-Chandan137",
    icon: FolderGit2,
    value: "github.com/its-Chandan137",
  },
  {
    label: "Portfolio",
    href: "https://chandansportfolio.vercel.app",
    icon: Globe,
    value: "chandansportfolio.vercel.app",
  },
];

const education = {
  period: "2017 - 2021",
  degree: "B.Tech in Computer Science",
  school: "Biju Patnaik University of Technology",
  cgpa: "8.2",
};

function SectionHeading({
  kicker,
  title,
  copy,
}: {
  kicker: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="section-kicker">{kicker}</p>
      <h2 className="section-title">{title}</h2>
      <p className="section-copy">{copy}</p>
    </div>
  );
}

export function PortfolioShell() {
  const [activeSection, setActiveSection] = useState("hero");
  const [menuOpen, setMenuOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 45%"],
  });

  useEffect(() => {
    if (sessionStorage.getItem("contact_sent") === "true") {
      setStatus("sent");
    }
  }, []);

  useEffect(() => {
    if (!resumeOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setResumeOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [resumeOpen]);

  useEffect(() => {
    function updateActiveSection() {
      const marker = window.scrollY + window.innerHeight * 0.32;
      let currentSection = sectionIds[0];

      sectionIds.forEach((sectionId) => {
        const element = document.getElementById(sectionId);

        if (element && marker >= element.offsetTop) {
          currentSection = sectionId;
        }
      });

      setActiveSection(currentSection);
    }

    function updateFromHash() {
      const hashSection = window.location.hash.replace("#", "");

      if (sectionIds.includes(hashSection)) {
        setActiveSection(hashSection);
      }
    }

    updateActiveSection();
    updateFromHash();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    window.addEventListener("hashchange", updateFromHash);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      window.removeEventListener("hashchange", updateFromHash);
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch(
        `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            email: form.email,
            message: form.message,
          }),
        },
      );

      if (res.ok) {
        setStatus("sent");
        sessionStorage.setItem("contact_sent", "true");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="relative overflow-hidden">
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div className="section-shell pt-4">
          <div className="panel flex items-center justify-between rounded-full px-4 py-3 shadow-glow">
            <a
              href="#hero"
              className="font-heading text-sm uppercase tracking-[0.4em] text-white transition hover:text-ember"
            >
              CHANDAN.S
            </a>

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full border border-white/10 p-2 text-white md:hidden"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <nav
              className={`${
                menuOpen ? "flex" : "hidden"
              } absolute left-5 right-5 top-[calc(100%+0.75rem)] rounded-3xl border border-white/10 bg-[#111215]/95 p-4 md:static md:flex md:w-auto md:items-center md:gap-2 md:rounded-full md:border-0 md:bg-transparent md:p-0`}
            >
              <div className="flex w-full flex-col gap-2 md:flex-row md:items-center">
                {navItems.map((item) => {
                  const active = activeSection === item.id;

                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => {
                        setMenuOpen(false);
                        setActiveSection(item.id);
                      }}
                      className={`rounded-full px-3 py-2 text-xs uppercase tracking-[0.3em] transition ${
                        active
                          ? "bg-ember text-charcoal"
                          : "text-slatecool hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </nav>
          </div>
        </div>
      </motion.header>

      <section id="hero" className="section-shell flex min-h-screen items-center pb-16 pt-24 sm:pt-28">
        <div className="grid w-full gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: {
                transition: {
                  staggerChildren: 0.12,
                },
              },
            }}
            className="max-w-3xl"
          >
            <motion.p
              variants={{
                hidden: { y: 18, opacity: 0 },
                show: { y: 0, opacity: 1 },
              }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="section-kicker"
            >
              Hyderabad, India
            </motion.p>
            <motion.h1
              variants={{
                hidden: { y: 18, opacity: 0 },
                show: { y: 0, opacity: 1 },
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mt-5 max-w-4xl font-heading text-4xl uppercase leading-[0.92] tracking-[0.08em] text-white sm:text-6xl sm:leading-[0.88] sm:tracking-[0.12em] lg:text-7xl"
            >
              Chandan Swarnakar
            </motion.h1>
            <motion.div
              variants={{
                hidden: { y: 18, opacity: 0 },
                show: { y: 0, opacity: 1 },
              }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="mt-5 flex flex-wrap items-center gap-3"
            >
              <span className="rounded-full border border-ember/30 bg-ember/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-amber-100">
                Software Engineer
              </span>
              <span className="rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-slatecool">
                Frontend &amp; Full-Stack · React · Next.js · Angular
              </span>
            </motion.div>
            <motion.p
              variants={{
                hidden: { y: 18, opacity: 0 },
                show: { y: 0, opacity: 1 },
              }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="mt-8 max-w-2xl text-base leading-8 text-slatecool sm:text-lg"
            >
              Software Engineer with 3+ years of experience building web applications in React,
              Next.js, Angular, and TypeScript for SaaS, healthcare, education, and government
              products. At Vedhas, I built LeadPilot AI across frontend and backend and brought
              its voice response time down from ~7–8s to ~2–3s.
            </motion.p>
            <motion.div
              variants={{
                hidden: { y: 18, opacity: 0 },
                show: { y: 0, opacity: 1 },
              }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ember px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:-translate-y-0.5 hover:bg-amber-300"
              >
                View My Work
                <ArrowRight size={16} />
              </a>
              <button
                type="button"
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm uppercase tracking-[0.2em] text-white transition hover:border-ember/60 hover:bg-white/5"
              >
                View Resume
                <FileText size={16} />
              </button>
            </motion.div>
            <motion.div
              variants={{
                hidden: { y: 18, opacity: 0 },
                show: { y: 0, opacity: 1 },
              }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mt-10 grid gap-3 border-t border-white/10 pt-6 text-sm text-slatecool sm:grid-cols-2"
            >
              <a
                href="mailto:chandanswarnakar13@gmail.com"
                className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3 transition hover:border-ember/30 hover:bg-white/[0.06]"
              >
                <Mail size={16} className="flex-none text-ember" />
                <span className="break-all">chandanswarnakar13@gmail.com</span>
              </a>
              <a
                href="https://github.com/its-Chandan137"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3 transition hover:border-ember/30 hover:bg-white/[0.06]"
              >
                <FolderGit2 size={16} className="flex-none text-ember" />
                GitHub
              </a>
              <div className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3">
                <MapPin size={16} className="flex-none text-ember" />
                <span>Hyderabad, India <span className="text-slatecool/70">(open to Bengaluru)</span></span>
              </div>
              <a
                href="https://linkedin.com/in/chandanswarnakar"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3 transition hover:border-ember/30 hover:bg-white/[0.06]"
              >
                <Linkedin size={16} className="flex-none text-ember" />
                LinkedIn
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-ember/20 via-transparent to-slatecool/10 blur-3xl" />
            <div className="panel relative h-[360px] overflow-hidden rounded-[2rem] border-amber-500/10 shadow-glow sm:h-[440px] lg:h-[520px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.08),transparent_55%)]" />
              <HeroScene />
              <div className="pointer-events-none absolute inset-0">
                <div className="absolute inset-[15%] rounded-full border border-ember/15" />
                <div className="absolute inset-[29%] rounded-full border border-white/10" />
                <div className="absolute inset-y-[22%] left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-ember/20 to-transparent" />
                <div className="absolute inset-x-[22%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-slatecool/20 to-transparent" />
                <div className="absolute left-7 top-7 rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[10px] uppercase tracking-[0.35em] text-slatecool">
                  React
                </div>
                <div className="absolute left-1/2 top-[18%] -translate-x-1/2 rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[10px] uppercase tracking-[0.35em] text-slatecool">
                  Next.js
                </div>
                <div className="absolute right-8 top-1/4 rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[10px] uppercase tracking-[0.35em] text-amber-100/70">
                  TypeScript
                </div>
                <div className="absolute right-10 top-[56%] rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[10px] uppercase tracking-[0.35em] text-slatecool">
                  Node.js
                </div>
                <div className="absolute bottom-20 left-8 rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[10px] uppercase tracking-[0.35em] text-slatecool">
                  Angular
                </div>
                <div className="absolute bottom-7 right-7 rounded-full border border-white/10 bg-black/20 px-3 py-2 text-[10px] uppercase tracking-[0.35em] text-slatecool">
                  AI / RAG
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="skills" className="relative py-24">
        <div className="absolute inset-x-0 top-16 h-[360px] opacity-70">
          <SkillsScene />
        </div>
        <div className="section-shell">
          <SectionHeading
            kicker="SKILLS"
            title="TOOLS I REACH FOR"
            copy="From frontend architecture and state management to real-time systems, backend integration, and AI-powered features, this stack reflects how I build production web applications."
          />
          <div className="relative mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {skills.map((skill, index) => {
              const Icon = skill.icon;

              return (
                <motion.article
                  key={skill.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.42, delay: index * 0.04, ease: "easeOut" }}
                  className="panel group relative overflow-hidden rounded-[1.75rem] p-6 transition hover:-translate-y-1 hover:border-ember/30 hover:shadow-glow"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/70 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl border border-ember/25 bg-ember/10 p-3 text-ember">
                      <Icon size={20} />
                    </div>
                    <div>
                      <p className="font-heading text-xl uppercase tracking-[0.18em] text-white">
                        {skill.title}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.25em] text-slatecool">
                        Category {String(index + 1).padStart(2, "0")}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-xs leading-5 text-slate-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="experience" className="py-24">
        <div className="section-shell">
          <SectionHeading
            kicker="EXPERIENCE"
            title="WORK TIMELINE"
            copy="3+ years building and owning production web applications across SaaS, healthcare, education, and government domains."
          />
          <div ref={timelineRef} className="relative mt-16 grid gap-10 lg:grid-cols-[140px_1fr]">
            <div className="hidden lg:block">
              <p className="sticky top-28 font-heading text-6xl uppercase tracking-[0.2em] text-white/10">
                Dev
              </p>
            </div>
            <div className="relative pl-8 sm:pl-10">
              <div className="absolute bottom-0 left-[8px] top-0 w-px bg-white/10 sm:left-3" />
              <motion.div
                style={{ scaleY: scrollYProgress, originY: 0 }}
                className="absolute bottom-0 left-[8px] top-0 w-px bg-gradient-to-b from-ember via-amber-300 to-transparent shadow-[0_0_12px_rgba(245,158,11,0.65)] sm:left-3"
              />
              <div className="space-y-10">
                {experience.map((item, index) => (
                  <motion.article
                    key={`${item.company}-${item.period}`}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }}
                    className="panel relative rounded-[1.75rem] p-6 sm:p-8"
                  >
                    <div className="absolute left-[-25px] top-8 h-4 w-4 rounded-full border-2 border-charcoal bg-ember shadow-[0_0_18px_rgba(245,158,11,0.9)] sm:left-[-31px]" />
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                      <div>
                        <p className="section-kicker">{item.period}</p>
                        <h3 className="mt-3 font-heading text-2xl uppercase tracking-[0.14em] text-white">
                          {item.company}
                        </h3>
                        <p className="mt-2 text-sm uppercase tracking-[0.22em] text-ember">
                          {item.role}
                        </p>
                      </div>
                      <div className="grid max-w-2xl gap-3">
                        {item.highlights.map((highlight) => (
                          <div key={highlight} className="flex gap-3 text-sm leading-7 text-slatecool">
                            <span className="mt-3 h-1.5 w-1.5 flex-none rounded-full bg-ember" />
                            <p>{highlight}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="py-24">
        <div className="section-shell">
          <SectionHeading
            kicker="PROJECTS"
            title="SELECTED WORK"
            copy="Production work across SaaS, healthcare, education, and government products, plus selected personal builds."
          />
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: index * 0.06, ease: "easeOut" }}
                className="group relative overflow-hidden rounded-[1.9rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-7 transition hover:-translate-y-1 hover:border-ember/35 hover:shadow-glow"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.18),transparent_36%)] opacity-0 transition group-hover:opacity-100" />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <p className="section-kicker">Case Study {String(index + 1).padStart(2, "0")}</p>
                    {(() => {
                      const projectLinks =
                        "links" in project && project.links
                          ? project.links
                          : "link" in project && project.link
                            ? [{ label: "Live", href: project.link }]
                            : [];

                      return projectLinks.length > 0 ? (
                        <div className="flex flex-wrap items-center justify-end gap-2">
                          {projectLinks.map((item) => (
                            <a
                              key={item.href}
                              href={item.href}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-100 shadow-[0_0_18px_rgba(245,158,11,0.12)] transition hover:-translate-y-0.5 hover:border-ember/70 hover:bg-ember/20 hover:text-white"
                              aria-label={`Open ${project.title} ${item.label}`}
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(245,158,11,0.9)]" />
                              {item.label}
                              <ExternalLink size={13} />
                            </a>
                          ))}
                        </div>
                      ) : null;
                    })()}
                  </div>
                  <h3 className="mt-4 font-heading text-2xl uppercase tracking-[0.1em] text-white sm:text-3xl sm:tracking-[0.14em]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.22em] text-ember">
                    {project.subtitle}
                  </p>
                  <p className="mt-6 max-w-2xl text-sm leading-7 text-slatecool">
                    {project.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-xs uppercase tracking-[0.16em] text-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="py-24">
        <div className="section-shell">
          <SectionHeading
            kicker="EDUCATION"
            title="ACADEMIC FOUNDATION"
            copy="A strong computer science foundation supporting frontend development, system thinking, and modern web engineering."
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.42, ease: "easeOut" }}
            className="panel mt-14 flex flex-col gap-6 rounded-[1.9rem] p-7 sm:flex-row sm:items-start sm:justify-between"
          >
            <div>
              <p className="section-kicker">{education.period}</p>
              <h3 className="mt-3 font-heading text-2xl uppercase tracking-[0.1em] text-white sm:text-3xl sm:tracking-[0.15em]">
                {education.degree}
              </h3>
              <p className="mt-2 text-sm uppercase tracking-[0.22em] text-ember">{education.school}</p>
            </div>
            <div className="rounded-[1.6rem] border border-white/10 bg-black/20 px-6 py-4 text-left sm:text-right">
              <p className="text-xs uppercase tracking-[0.25em] text-slatecool">CGPA</p>
              <p className="mt-2 font-heading text-4xl uppercase tracking-[0.18em] text-white">
                {education.cgpa}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="contact" className="pb-24 pt-24">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <SectionHeading
                kicker="CONTACT"
                title="LET'S BUILD SOMETHING GREAT"
                copy="Open to Software Engineer and Frontend roles (Hyderabad or Bengaluru). If you need someone who can own modules end-to-end, let's talk."
              />
              <div className="mt-8 space-y-3">
                {contactLinks.map((item) => {
                  const Icon = item.icon;
                  const isPhone = item.label === "Phone";

                  if (isPhone) {
                    return (
                      <div
                        key={item.label}
                        className="flex min-w-0 items-center gap-4 rounded-[1.4rem] border border-white/10 bg-white/[0.04] px-4 py-4"
                      >
                        <span className="flex-none rounded-2xl border border-ember/25 bg-ember/10 p-3 text-ember">
                          <Icon size={18} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs uppercase tracking-[0.28em] text-slatecool">
                            {item.label}
                          </span>
                          <span className="mt-1 block text-sm text-slatecool">
                            Available in resume
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setResumeOpen(true)}
                          className="inline-flex flex-none items-center gap-2 rounded-full border border-ember/40 bg-ember/10 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-100 shadow-[0_0_18px_rgba(245,158,11,0.12)] transition hover:-translate-y-0.5 hover:border-ember/70 hover:bg-ember/20 hover:text-white"
                          aria-label="Open resume to view phone number"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(245,158,11,0.9)]" />
                          Resume
                          <FileText size={13} />
                        </button>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                      className="flex min-w-0 items-center gap-4 rounded-[1.4rem] border border-white/10 bg-white/[0.04] px-4 py-4 transition hover:border-ember/35 hover:bg-white/[0.08]"
                    >
                      <span className="flex-none rounded-2xl border border-ember/25 bg-ember/10 p-3 text-ember">
                        <Icon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs uppercase tracking-[0.28em] text-slatecool">
                          {item.label}
                        </span>
                        <span className="mt-1 block break-all text-sm text-white sm:break-normal">{item.value}</span>
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {status === "sent" ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, ease: "easeOut" }}
                className="panel rounded-[2rem] p-8"
              >
                <div className="flex flex-col items-center justify-center text-center">
                  <CheckCircle2 size={48} className="text-ember" />
                  <h3 className="mt-5 text-xl font-semibold text-white">Message Received</h3>
                  <p className="mt-3 text-slatecool">
                    Thanks for reaching out - I&apos;ll get back to you soon.
                  </p>
                  <p className="mt-4 text-xs text-white/30">
                    You can send another message in a new browser session.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.42, ease: "easeOut" }}
                onSubmit={handleSubmit}
                className="panel rounded-[2rem] p-6 sm:p-8"
              >
                <div className="grid gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="text-xs uppercase tracking-[0.28em] text-slatecool"
                    >
                      Name
                    </label>
                    <input
                      id="name"
                      value={form.name}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          name: event.target.value,
                        }))
                      }
                      required
                      className="mt-3 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-ember/40 focus:bg-black/30"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="text-xs uppercase tracking-[0.28em] text-slatecool"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          email: event.target.value,
                        }))
                      }
                      required
                      className="mt-3 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-ember/40 focus:bg-black/30"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="text-xs uppercase tracking-[0.28em] text-slatecool"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      value={form.message}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          message: event.target.value,
                        }))
                      }
                      required
                      rows={6}
                      className="mt-3 w-full rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-ember/40 focus:bg-black/30"
                      placeholder="Tell me about your project, role, or product needs."
                    />
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-ember px-6 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:-translate-y-0.5 hover:bg-amber-300"
                    >
                      {status === "sending" ? (
                        <>
                          Sending...
                          <Loader2 size={16} className="animate-spin" />
                        </>
                      ) : (
                        <>
                          Send Message
                          <ArrowRight size={16} />
                        </>
                      )}
                    </button>
                  </div>
                  {status === "error" ? (
                    <p className="mt-2 text-xs text-red-400">
                      Something went wrong. Try emailing directly at{" "}
                      chandanswarnakar13@gmail.com
                    </p>
                  ) : null}
                </div>
              </motion.form>
            )}
          </div>
        </div>
      </section>

      <footer className="section-shell pb-10">
        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.22em] text-slatecool sm:flex-row sm:items-center sm:justify-between">
          <p>Chandan Swarnakar</p>
          <p>Software Engineering · React · Next.js · Angular · TypeScript · Real-time &amp; AI</p>
          <p className="inline-flex items-center gap-2">
            <FolderGit2 size={14} />
            Next.js 14 + Three.js + Framer Motion
          </p>
        </div>
      </footer>

      <AnimatePresence>
        {resumeOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-0 z-[80] flex items-center justify-center p-2 sm:p-4"
            aria-modal="true"
            role="dialog"
            aria-label="Resume preview"
          >
            <button
              type="button"
              aria-label="Close resume preview"
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              onClick={() => setResumeOpen(false)}
            />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.16),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.12),transparent_30%)]" />

            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
              className="panel relative z-10 flex h-[94vh] w-full max-w-[96rem] flex-col overflow-hidden rounded-[1.5rem] border-amber-500/20 shadow-glow sm:rounded-[2rem]"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ember/80 to-transparent" />
              <div className="flex flex-col gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="rounded-2xl border border-ember/25 bg-ember/10 p-2.5 text-ember sm:p-3">
                    <FileText size={20} />
                  </div>
                  <div>
                    <p className="section-kicker">Resume Preview</p>
                    <h3 className="mt-1 font-heading text-lg uppercase tracking-[0.14em] text-white sm:text-2xl">
                      Chandan Swarnakar
                    </h3>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-slatecool sm:text-xs">
                      Mr_Chandan_Resume.pdf · Software Engineer
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <a
                    href="/Mr_Chandan_Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-black/20 px-4 py-2.5 text-xs uppercase tracking-[0.2em] text-slatecool transition hover:border-ember/40 hover:text-white"
                  >
                    Open Tab
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href="/Mr_Chandan_Resume.pdf"
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-ember px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal transition hover:-translate-y-0.5 hover:bg-amber-300"
                  >
                    Download
                    <Download size={14} />
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(false)}
                    className="inline-flex items-center justify-center rounded-full border border-white/10 bg-black/20 p-2.5 text-slatecool transition hover:border-ember/40 hover:text-white"
                    aria-label="Close preview"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 bg-[#0c0d10] p-2 sm:p-3">
                <div className="pointer-events-none absolute inset-x-10 top-0 h-28 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.2),transparent_70%)]" />
                <div className="relative h-full overflow-hidden rounded-[1rem] border border-amber-500/10 bg-[#1a1b1f] shadow-[0_0_0_1px_rgba(245,158,11,0.08),0_24px_90px_rgba(0,0,0,0.55)]">
                  <div className="flex items-center justify-between border-b border-white/10 bg-black/30 px-4 py-2 text-[10px] uppercase tracking-[0.25em] text-slatecool">
                    <span className="inline-flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-ember shadow-[0_0_10px_rgba(245,158,11,0.9)]" />
                      Live Resume Preview
                    </span>
                    <span className="hidden sm:inline">Scroll to read · Download for best quality</span>
                  </div>
                  <iframe
                    title="Mr Chandan Resume preview"
                    src="/Mr_Chandan_Resume.pdf#toolbar=0&navpanes=0&zoom=125"
                    className="h-[calc(100%-37px)] w-full bg-white"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </main>
  );
}
