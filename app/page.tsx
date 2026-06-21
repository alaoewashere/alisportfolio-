"use client";

import { useEffect, useRef, useState } from "react";
import { PixelHero } from "@/components/ui/pixel-perfect-hero";
import { SpaceBackground } from "@/components/ui/space-background";
import {
  ArrowUpRight,
  Mail,
  Smartphone,
  Globe,
  Bot,
  Zap,
  Github,
  Linkedin,
  Twitter,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

/* ── Scroll reveal hook ───────────────────────────────────── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ── Nav ─────────────────────────────────────────────────── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Stack", href: "#stack" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-12 h-16 transition-all duration-300",
        scrolled
          ? "bg-black/60 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      )}
    >
      <a href="#" className="font-display font-extrabold text-xl text-foreground tracking-tight">
        AH<span className="text-primary">.</span>
      </a>

      <div className="hidden md:flex items-center gap-1">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="px-4 py-2 font-body text-sm text-muted-foreground hover:text-foreground rounded-full transition-colors duration-200 hover:bg-primary/5"
          >
            {l.label}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-primary/30 text-primary text-sm font-sans font-medium hover:bg-primary/10 transition-all duration-200"
      >
        Hire me
      </a>
    </nav>
  );
}

/* ── About ───────────────────────────────────────────────── */
function About() {
  return (
    <section id="about" className="relative py-32 px-4 sm:px-6 lg:px-12 overflow-hidden" style={{zIndex:1}}>

      <div className="max-w-6xl mx-auto">
        {/* Label */}
        <div className="reveal flex items-center gap-3 mb-16">
          <span className="font-mono text-primary text-[11px] tracking-[0.14em] uppercase">02 / About</span>
          <div className="flex-1 h-px bg-primary/15" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — text */}
          <div>
            <h2 className="reveal font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight mb-8">
              Hey, I&apos;m{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Ali.
              </span>
            </h2>

            <div className="space-y-5 font-body text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p className="reveal">
                I build the things people use every day — and the systems
                running quietly behind them. From fintech wallets that move real
                money to AI agents that replace entire workflows.
              </p>
              <p className="reveal">
                I work across the full stack, from pixel-perfect mobile UIs to
                production APIs and database architectures. Whatever the layer,
                I ship things that hold up.
              </p>
              <p className="reveal">
                Six live products across multiple industries. Always building
                the next one.
              </p>
            </div>
          </div>

          {/* Right — stats + avatar placeholder */}
          <div className="flex flex-col gap-6">
            {/* Avatar */}
            <div className="reveal relative w-full max-w-sm mx-auto lg:mx-0">
              <div className="relative rounded-2xl overflow-hidden aspect-square bg-black/40 backdrop-blur-sm border border-white/10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display font-extrabold text-8xl text-primary/20">AH</span>
                </div>
                {/* corner accents */}
                <div className="absolute top-3 left-3 w-6 h-6 border-t-2 border-l-2 border-primary/50 rounded-tl-sm" />
                <div className="absolute top-3 right-3 w-6 h-6 border-t-2 border-r-2 border-primary/50 rounded-tr-sm" />
                <div className="absolute bottom-3 left-3 w-6 h-6 border-b-2 border-l-2 border-secondary/40 rounded-bl-sm" />
                <div className="absolute bottom-3 right-3 w-6 h-6 border-b-2 border-r-2 border-secondary/40 rounded-br-sm" />
              </div>
              {/* floating badge */}
              <div className="absolute -bottom-4 -right-4 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl px-4 py-3 shadow-xl">
                <span className="font-mono text-primary text-xs">Available for hire</span>
              </div>
            </div>

            {/* Stats */}
            <div className="reveal grid grid-cols-3 gap-4 mt-6">
              {[
                { n: "3+", label: "Years shipping" },
                { n: "6+", label: "Live products" },
                { n: "∞",  label: "Ideas in motion" },
              ].map(({ n, label }) => (
                <div
                  key={label}
                  className="bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-5 text-center hover:border-white/25 hover:shadow-[0_0_20px_rgba(255,255,255,0.08)] transition-all duration-300"
                >
                  <p className="font-display font-extrabold text-3xl sm:text-4xl bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent">
                    {n}
                  </p>
                  <p className="font-body text-xs text-muted-foreground mt-1 leading-snug">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Services ────────────────────────────────────────────── */
const SERVICES = [
  {
    icon: Smartphone,
    title: "Mobile Apps",
    desc: "Native-quality iOS & Android apps. React Native, real-time sync, App Store ready. Built for scale from day one.",
    rotate: "-1.5deg",
  },
  {
    icon: Globe,
    title: "Websites & Web Apps",
    desc: "Fast, responsive, conversion-driven. From landing pages to full SaaS platforms with auth, billing, and dashboards.",
    rotate: "1deg",
  },
  {
    icon: Bot,
    title: "AI Agents",
    desc: "Autonomous systems that reason, plan, and act. LangChain, OpenAI, custom tool chains — agents that do the work for you.",
    rotate: "0.5deg",
  },
  {
    icon: Zap,
    title: "Automation Workflows",
    desc: "End-to-end business automation with n8n, Make, and custom APIs. Systems that run without human touch.",
    rotate: "-1deg",
  },
];

function Services() {
  return (
    <section id="services" className="relative py-32 px-4 sm:px-6 lg:px-12 overflow-hidden" style={{zIndex:1}}>

      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-3 mb-6">
          <span className="font-mono text-primary text-[11px] tracking-[0.14em] uppercase">03 / Services</span>
          <div className="flex-1 h-px bg-primary/15" />
        </div>

        <h2 className="reveal font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-16 leading-tight">
          What I do<span className="text-primary">.</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {SERVICES.map(({ icon: Icon, title, desc, rotate }) => (
            <div
              key={title}
              className="reveal group bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/25 hover:shadow-[0_20px_60px_rgba(255,255,255,0.08)] transition-all duration-300 cursor-default"
              style={{ transform: `rotate(${rotate})` }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "rotate(0deg)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = `rotate(${rotate})`)}
            >
              <div className="w-12 h-12 rounded-xl bg-white/8 border border-white/15 flex items-center justify-center mb-6 group-hover:bg-white/15 transition-colors duration-300">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-sans font-semibold text-xl text-foreground mb-3">{title}</h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Projects ────────────────────────────────────────────── */
const PROJECTS = [
  {
    name: "KYVO",
    tagline: "Digital Wallet & Fintech Platform",
    desc: "Premium mobile banking — instant global transfers, real-time asset tracking, biometric auth, and dynamic card controls.",
    tags: ["React Native", "Node.js", "PostgreSQL"],
    url: "https://kyvo-app-three.vercel.app",
    featured: true,
    accent: "#FFFFFF",
  },
  {
    name: "Booztiq",
    tagline: "Iraqi Lifestyle E-Commerce",
    desc: "350+ pods, 250+ hookah products, board games. Dark premium storefront for a discerning Iraqi market.",
    tags: ["Next.js", "Tailwind", "Supabase"],
    url: "https://booztiq.vercel.app",
    featured: false,
    accent: "#AAAAAA",
  },
  {
    name: "High Dose",
    tagline: "Specialty Coffee Brand",
    desc: "Single-origin sourcing, in-house roasting, artisanal story. A brand site that matches the craft.",
    tags: ["React", "Framer", "Netlify"],
    url: "https://highdose.netlify.app",
    featured: false,
    accent: "#DDDDDD",
  },
  {
    name: "Barber Booking",
    tagline: "Bilingual Appointment Platform",
    desc: "Real-time slot management in Arabic & Turkish. Mobile-first booking for barbershops.",
    tags: ["Next.js", "Supabase", "i18n"],
    url: "https://bookingforberber.vercel.app",
    featured: false,
    accent: "#FFFFFF",
  },
  {
    name: "Akko",
    tagline: "AI & Tech Agency",
    desc: "Full-service digital agency — web dev, mobile apps, AI tools, and automation under one roof.",
    tags: ["Next.js", "OpenAI", "n8n"],
    url: "https://akko.vercel.app",
    featured: false,
    accent: "#888888",
  },
  {
    name: "Bite",
    tagline: "Food Delivery App",
    desc: "Fast ordering, live tracking, and a restaurant management panel — built for speed and built to scale.",
    tags: ["React Native", "Firebase"],
    url: "https://bite-app-three.vercel.app",
    featured: false,
    accent: "#CCCCCC",
  },
];

function Projects() {
  const featured = PROJECTS.find((p) => p.featured)!;
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="work" className="relative py-32 px-4 sm:px-6 lg:px-12 overflow-hidden" style={{zIndex:1}}>

      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-3 mb-6">
          <span className="font-mono text-primary text-[11px] tracking-[0.14em] uppercase">04 / Work</span>
          <div className="flex-1 h-px bg-primary/15" />
        </div>

        <h2 className="reveal font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-16 leading-tight">
          Things I&apos;ve built<span className="text-primary">.</span>
        </h2>

        {/* Featured */}
        <div className="reveal mb-8">
          <a
            href={featured.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block bg-black/45 backdrop-blur-sm border border-white/10 rounded-3xl p-8 sm:p-12 hover:border-white/25 hover:shadow-[0_30px_80px_rgba(255,255,255,0.08)] transition-all duration-500"
          >
            <div className="flex items-start justify-between mb-8">
              <div>
                <span className="font-mono text-primary text-[11px] tracking-[0.12em] uppercase">Featured Project</span>
                <h3
                  className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl mt-2 leading-none bg-clip-text text-transparent"
                  style={{ backgroundImage: `linear-gradient(135deg, #FFFFFF, #888888)` }}
                >
                  {featured.name}
                </h3>
                <p className="font-sans text-foreground/70 text-lg mt-2">{featured.tagline}</p>
              </div>
              <div className="hidden sm:flex w-12 h-12 rounded-full border border-primary/30 items-center justify-center group-hover:bg-primary/10 transition-colors duration-300">
                <ArrowUpRight className="w-5 h-5 text-primary" />
              </div>
            </div>
            <p className="font-body text-muted-foreground text-base sm:text-lg leading-relaxed max-w-xl mb-8">
              {featured.desc}
            </p>
            <div className="flex flex-wrap gap-2">
              {featured.tags.map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] text-primary border border-primary/25 bg-primary/5 px-3 py-1.5 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="reveal group bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-white/25 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(255,255,255,0.08)] transition-all duration-300 flex flex-col"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-display font-bold"
                  style={{ background: `${p.accent}18`, color: p.accent }}
                >
                  {p.name[0]}
                </div>
                <ExternalLink className="w-4 h-4 text-muted-foreground/40 group-hover:text-primary transition-colors duration-200" />
              </div>
              <h3 className="font-sans font-semibold text-lg text-foreground mb-1">{p.name}</h3>
              <p className="font-mono text-[11px] text-muted-foreground/70 mb-3">{p.tagline}</p>
              <p className="font-body text-sm text-muted-foreground leading-relaxed flex-1 mb-5">{p.desc}</p>
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] text-muted-foreground border border-primary/15 px-2 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Stack ───────────────────────────────────────────────── */
const STACK_GROUPS = [
  {
    label: "Frontend",
    color: "#FFFFFF",
    items: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
  },
  {
    label: "Mobile",
    color: "#CCCCCC",
    items: ["React Native", "Expo", "iOS", "Android"],
  },
  {
    label: "Backend",
    color: "#AAAAAA",
    items: ["Node.js", "Python", "FastAPI", "PostgreSQL", "Redis"],
  },
  {
    label: "AI & Agents",
    color: "#FFFFFF",
    items: ["LangChain", "OpenAI", "RAG", "Vector DBs", "n8n", "Make"],
  },
  {
    label: "DevOps",
    color: "#888888",
    items: ["Docker", "Vercel", "AWS", "GitHub Actions", "Netlify"],
  },
];

function Stack() {
  return (
    <section id="stack" className="relative py-32 px-4 sm:px-6 lg:px-12 overflow-hidden" style={{zIndex:1}}>

      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-3 mb-6">
          <span className="font-mono text-primary text-[11px] tracking-[0.14em] uppercase">05 / Stack</span>
          <div className="flex-1 h-px bg-primary/15" />
        </div>

        <h2 className="reveal font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-4 leading-tight">
          Built with<span className="text-primary">.</span>
        </h2>
        <p className="reveal font-body text-muted-foreground mb-16">The tools in the stack.</p>

        <div className="space-y-12">
          {STACK_GROUPS.map(({ label, color, items }) => (
            <div key={label} className="reveal">
              <p className="font-mono text-[11px] tracking-[0.14em] uppercase mb-4" style={{ color }}>
                {label}
              </p>
              <div className="flex flex-wrap gap-3">
                {items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-sm px-4 py-2.5 rounded-full border transition-all duration-200 hover:scale-105 cursor-default"
                    style={{
                      color,
                      borderColor: `${color}30`,
                      background: `${color}08`,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = `${color}18`;
                      (e.currentTarget as HTMLElement).style.borderColor = `${color}60`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = `${color}08`;
                      (e.currentTarget as HTMLElement).style.borderColor = `${color}30`;
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Contact ─────────────────────────────────────────────── */
function Contact() {
  return (
    <section id="contact" className="relative py-32 px-4 sm:px-6 lg:px-12 overflow-hidden" style={{zIndex:1}}>

      <div className="max-w-4xl mx-auto text-center">
        <div className="reveal flex items-center justify-center gap-3 mb-16">
          <div className="flex-1 h-px bg-primary/15" />
          <span className="font-mono text-primary text-[11px] tracking-[0.14em] uppercase">06 / Contact</span>
          <div className="flex-1 h-px bg-primary/15" />
        </div>

        <div className="reveal mb-4">
          <span className="font-mono text-primary text-xs tracking-[0.14em] uppercase">Available for work</span>
        </div>

        <h2 className="reveal font-display font-extrabold text-5xl sm:text-6xl lg:text-8xl text-foreground leading-tight mb-6">
          Let&apos;s build{" "}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            something real.
          </span>
        </h2>

        <p className="reveal font-body text-muted-foreground text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-12">
          Freelance, contracts, and long-term collaborations.
          <br />
          Mobile apps · Web platforms · AI systems · Automation.
        </p>

        {/* Email */}
        <div className="reveal mb-10">
          <a
            href="mailto:aliloyas123@gmail.com"
            className="inline-block font-sans font-semibold text-xl sm:text-2xl md:text-3xl text-primary hover:text-accent transition-colors duration-200 group"
          >
            aliloyas123@gmail.com
            <span className="block w-0 group-hover:w-full h-px bg-primary mt-1 transition-all duration-300" />
          </a>
        </div>

        {/* Buttons */}
        <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="mailto:aliloyas123@gmail.com"
            className="inline-flex items-center gap-2 h-14 px-8 rounded-full bg-primary text-primary-foreground font-sans font-semibold text-sm shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_60px_rgba(255,255,255,0.25)] hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
          >
            <Mail className="w-4 h-4" />
            Email Me
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-14 px-8 rounded-full border border-primary/30 text-primary font-sans font-semibold text-sm hover:bg-primary/10 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
          >
            LinkedIn
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Social icons */}
        <div className="reveal flex items-center justify-center gap-4">
          {[
            { icon: Github, href: "https://github.com", label: "GitHub" },
            { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
            { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-11 h-11 rounded-full border border-primary/20 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-200"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="reveal mt-20 pt-8 border-t border-primary/10">
          <p className="font-body text-sm text-muted-foreground/60">
            © 2025 Ali Hussen · Built with intention.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Page ────────────────────────────────────────────────── */
export default function Portfolio() {
  useReveal();

  return (
    <div className="relative" style={{zIndex:1}}>
      {/* Global star field — fixed behind everything */}
      <SpaceBackground />

      <Nav />

      {/* Hero */}
      <section id="hero">
        <PixelHero
          word1="Ali"
          word2="Hussen."
          description="Full-stack developer. I build mobile apps, web platforms, AI agents, and the automation systems that make them run."
          primaryCta="View My Work"
          primaryCtaMobile="My Work"
          secondaryCta="GitHub"
          secondaryCtaMobile="GitHub"
          onPrimaryClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
          githubUrl="https://github.com"
        />
      </section>

      <About />
      <Services />
      <Projects />
      <Stack />
      <Contact />
    </div>
  );
}
