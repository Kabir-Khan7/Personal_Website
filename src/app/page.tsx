"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = ["Home", "About", "Services", "Portfolio", "Contact"];
const navTargets: Record<string, string> = {
  Home: "home",
  About: "home",
  Services: "services",
  Portfolio: "portfolio",
  Contact: "contact",
};

const highlights = [
  { label: "Collaboration", value: "Freelance & long-term partner roles", placement: "collaboration" },
  { label: "Focus", value: "AI · ML · Computer Vision", placement: "focus" },
  { label: "Currently", value: "Building computer vision workflows", placement: "currently" },
  { label: "Skills", value: "Python · YOLO · TypeScript · FastAPI", placement: "skills" },
];

const services = [
  {
    title: "Custom AI / ML systems",
    copy: "Model strategy, data workflows, and production-grade Python services tuned to your roadmap.",
    tags: ["Python", "MLOps", "Evaluation"],
  },
  {
    title: "Computer vision builds",
    copy: "OpenCV and YOLO powered applications with thoughtful UX—ideal for detection, tracking, and analytics.",
    tags: ["OpenCV", "YOLO", "Realtime"],
  },
  {
    title: "AI enablement",
    copy: "Fractional partner for teams that need research, prototyping, and guided rollouts of AI features.",
    tags: ["Strategy", "Workshops", "Launch"],
  },
];

const projects = [
  {
    title: "AI-Agent Copilot",
    summary: "A Streamlit cockpit that wraps OpenAI tooling, retrieval, and guardrails so business teams can query safely.",
    stack: "Python · OpenAI SDK · Streamlit",
    link: "https://github.com/Kabir-Khan7/AI-Agent",
  },
  {
    title: "StudyHive Studio",
    summary: "Collaborative learning spaces with live rooms, prompts, and accountability dashboards for student cohorts.",
    stack: "Python · Streamlit · Firebase",
    link: "https://github.com/Kabir-Khan7/StudyHive-App",
  },
  {
    title: "Server Pulse Monitor",
    summary: "Lightweight observability for ops teams—live performance charts plus alerting when resources spike.",
    stack: "Python · psutil · Rich",
    link: "https://github.com/Kabir-Khan7/Server-Monitoring",
  },
  {
    title: "arkin-mvp",
    summary: "Prototype financial agent that combines LLM orchestration with structured workflows for actionable insights.",
    stack: "Python · Agents · Finance",
    link: "https://github.com/Kabir-Khan7/arkin-mvp",
  },
  {
    title: "Image Processing Fundamentals",
    summary: "A catalog of OpenCV experiments covering segmentation, detection, transformations, and clean visualization tooling.",
    stack: "Python · OpenCV · Vision",
    link: "https://github.com/Kabir-Khan7/Image-Processing_Fundamental",
  },
  {
    title: "Invoice OCR Extractor",
    summary: "OCR workflow that reads invoices, extracts key entities, and outputs structured data ready for finance operations.",
    stack: "Python · OCR · Automation",
    link: "https://github.com/Kabir-Khan7/Invoice-OCR-Extractor",
  },
];

type Theme = "light" | "dark";
const THEME_KEY = "kabir-theme";
const auroraLayers = [0, 1, 2];

export default function Home() {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") {
      return "light";
    }
    const stored = window.localStorage.getItem(THEME_KEY) as Theme | null;
    return stored ?? "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "light" ? "dark" : "light"));

  return (
    <>
      <div className="aurora-field" aria-hidden="true">
        {auroraLayers.map((layer) => (
          <span key={layer} style={{ animationDelay: `${layer * 3}s` }} />
        ))}
      </div>
      <div className="site-shell">
      <header className="site-nav">
        <div className="brand">Kabir Khurshid</div>
        <nav className="nav-links">
          {navLinks.map((link) => (
            <a key={link} href={`#${navTargets[link]}`}>
              {link}
            </a>
          ))}
        </nav>
        <button className="theme-toggle btn btn-ghost" onClick={toggleTheme}>
          {theme === "light" ? "Dark mode" : "Light mode"}
        </button>
      </header>

      <main className="site-main">
        <section className="hero-shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Kabir Khurshid · AI developer</p>
            <h1>
              Available for freelance AI/ML projects and partnership roles that demand{" "}
              <span>deliberate, vision-powered products.</span>
            </h1>
            <p>
              Freelance-friendly and collaboration ready. I build AI and computer vision experiences with Python,
              TypeScript, and thoughtful storytelling so your product feels personable and precise. Currently focusing
              on camera intelligence and ML-powered automation.
            </p>
            <div className="hero-cta">
              <Link className="btn btn-primary" href="#services">
                Explore services
              </Link>
              <Link className="btn btn-secondary" href="#contact">
                Book a call
              </Link>
            </div>
            <div className="hero-meta">
              {highlights.map((item) => (
                <div key={item.label} className={`meta-card ${item.placement}`}>
                  <span>{item.label}</span>
                  {item.value}
                </div>
              ))}
            </div>
            <p className="career-callout">Open for any career opportunity as an AI Developer.</p>
          </div>

          <div className="hero-portrait" aria-label="Portrait of Kabir Khurshid">
            <div className="portrait-frame">
              <Image src="/personal_image.jpg" alt="Kabir Khurshid" width={640} height={860} priority />
              <div className="portrait-signature">
                <span>Kabir Khurshid</span>
              </div>
            </div>
            <p className="portrait-quote">
              “Success is not final, failure is not fatal: it is the courage to continue that counts.” — Winston Churchill
            </p>
          </div>
        </section>

        <section className="section" id="services">
          <div className="section-head">
            <p className="eyebrow">Services</p>
            <h2>Interview-inspired discovery, rigorous engineering.</h2>
            <p>
              Every engagement starts with deep listening, then moves into design sprints and async delivery. Your brand
              voice stays intact while the AI stack becomes dependable.
            </p>
          </div>
          <div className="card-grid">
            {services.map((service) => (
              <div key={service.title} className="card">
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <div className="badge-row">
                  {service.tags.map((tag) => (
                    <span key={tag} className="badge">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="portfolio">
          <div className="section-head">
            <p className="eyebrow">Portfolio</p>
            <h2>Selected collaborations & open source experiments.</h2>
            <p>Projects that blend clean UX with applied AI. Ask for private demos if you&apos;d like a walkthrough.</p>
          </div>
          <div className="card-grid projects-grid">
            {projects.map((project) => (
              <div key={project.title} className="card">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <p className="badge-row">
                  <span className="badge">{project.stack}</span>
                </p>
                <Link href={project.link} target="_blank">
                  View project ↗
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-card" id="contact">
          <div>
            <p className="eyebrow">Contact</p>
            <h3>Open to freelance, consulting, and in-house partnerships.</h3>
          </div>
          <div className="contact-details">
            <div>
              Email · <Link href="mailto:kabirkhurshid.official@gmail.com">kabirkhurshid.official@gmail.com</Link>
            </div>
            <div>
              GitHub ·{" "}
              <Link href="https://github.com/Kabir-Khan7" target="_blank">
                Kabir-Khan7
              </Link>
            </div>
            <div>
              LinkedIn ·{" "}
              <Link href="https://www.linkedin.com/in/kabir-khurshid-6051b8246" target="_blank">
                /in/kabir-khurshid
              </Link>
            </div>
          </div>
          <Link className="btn btn-primary" href="mailto:kabirkhurshid.official@gmail.com">
            Send project brief
          </Link>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Kabir Khurshid</span>
        <span>Built with Next.js · Tailwind · a calm storytelling vibe.</span>
      </footer>
      </div>
    </>
  );
}
