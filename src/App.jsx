import { useEffect, useState } from "react";

const projects = [
  {
    type: "LEAD MOBILE APPLICATION ENGINEER · SKYACH SOFTWARE SOLUTIONS",
    title: "ConstructOye",
    description:
      "At SkyAch, contributed to ConstructOye's full-stack product and mobile application as lead mobile application engineer. Led mobile architecture and technical problem-solving decisions for a platform serving the construction ecosystem.",
    tags: ["React Native", "REST APIs", "WebSocket", "Google Maps", "Android & iOS"],
    visual: "dashboard",
    date: "2024 — 2026",
    websiteUrl: "https://www.constructoye.com/",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.constructme&pcampaignid=web_share",
  },
  {
    type: "MOBILE EXPERIENCE",
    title: "Another project title",
    description:
      "Share what you built, who it helped, and one detail that made the work meaningful.",
    tags: ["Technology", "Framework"],
    visual: "mobile",
  },
  {
    type: "DEVELOPER TOOLING",
    title: "One more project",
    description:
      "Add a concise case study showing your engineering judgment and the impact of your work.",
    tags: ["Technology", "Framework", "Tooling"],
    visual: "code",
  },
];

const principles = [
  {
    title: "Make it clear",
    description: "Simple, useful experiences start with understanding the problem.",
  },
  {
    title: "Make it dependable",
    description: "Good engineering earns trust through thoughtful decisions.",
  },
  {
    title: "Keep learning",
    description: "Stay curious, share what you know, and leave things better.",
  },
];

const toolkit = [
  "React Native",
  "React.js",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Redux",
  "Context API",
  "Node.js",
  "Express.js",
  "Ruby on Rails",
  "REST APIs",
  "WebSocket",
  "Firebase",
  "Android & iOS",
  "JSI · Fabric · TurboModules",
  "Google Maps",
  "Git · GitHub",
  "CI/CD",
  "Xcode · Android Studio",
  "Metro Bundler",
  "Performance optimization",
];

const experience = [
  {
    date: "SEP 2026 — PRESENT",
    title: "Software Engineer T1 (Frontend)",
    organization: "Dailoqa Solutions India",
    description:
      "Building a bridge application for Aadhaar-based identity verification, integrating Aadhaar FaceRD APIs and collaborating with backend engineers on the end-to-end verification flow.",
  },
  {
    date: "APR 2024 — SEP 2026",
    title: "Full-Stack React Native Developer",
    organization: "SkyAch Software Solution Pvt. Ltd. · Chandigarh",
    description:
      "Owned cross-platform app features and production releases; upgraded React Native 0.70 to 0.83, integrated REST APIs and WebSocket live worker tracking with Google Maps, and improved performance through FlatList optimization and lazy loading.",
  },
  {
    date: "AUG 2023 — APR 2024",
    title: "Full-Stack Developer Trainee",
    organization: "Sharpener Tech",
    description:
      "Completed intensive full-stack training and built projects using JavaScript, React.js, Node.js, Express.js, and relational databases.",
  },
  {
    date: "2019 — 2023",
    title: "B.Tech · Information Technology",
    organization: "Institute of Engineering and Technology, Dr. Rammanohar Lohia Awadh University",
    description: "Ayodhya, Uttar Pradesh",
  },
];

function Wordmark({ footer = false }) {
  return (
    <a
      className={`wordmark${footer ? " footer-wordmark" : ""}`}
      href="#home"
      aria-label="Vinay Jaiswal, home"
    >
      <span className="wordmark-mark" aria-hidden="true">
        V
      </span>
      <span>
        Vinay Jaiswal<span className="wordmark-period">.</span>
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Wordmark />
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          <a href="#work" onClick={closeMenu}>
            Work
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}

function HeroArt() {
  return (
    <div className="hero-art" aria-label="Abstract portfolio illustration">
      <div className="art-orbit orbit-one" />
      <div className="art-orbit orbit-two" />
      <div className="art-core">
        <span className="core-bracket">&lt;</span>
        <span className="core-slash">/</span>
        <span className="core-bracket">&gt;</span>
      </div>
      <div className="art-label art-label-top">
        <span className="label-line" /> GOOD IDEAS, BUILT WELL
      </div>
      <div className="art-label art-label-bottom">
        <span className="mono-label">FIG. 01</span>
        <span>Curiosity → craft</span>
      </div>
      <span className="art-star star-one" aria-hidden="true">
        ✳
      </span>
      <span className="art-star star-two" aria-hidden="true">
        ✳
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" /> Software engineer{" "}
          <span className="eyebrow-divider">/</span> Mirzapur, India
        </p>
        <h1 id="hero-title">
          I build digital
          <br />
          things <span className="accent-text">that matter.</span>
        </h1>
        <p className="hero-description">
          I build cross-platform mobile and full-stack products with React
          Native, React.js, Next.js, and Node.js—with a focus on reliable
          integrations, performance, and user-focused experiences.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore my work <span aria-hidden="true">↓</span>
          </a>
          <a className="text-link" href="#contact">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="hero-footnote">
          <span className="mono-label">FOCUS</span>
          <span>Building thoughtful software</span>
        </div>
      </div>
      <HeroArt />
      <a className="scroll-cue" href="#work">
        <span className="scroll-line" /> SCROLL TO EXPLORE
      </a>
      <span className="hero-index mono-label" aria-hidden="true">
        01 — 05
      </span>
    </section>
  );
}

function DashboardVisual() {
  return (
    <div className="dashboard-window">
      <div className="window-top">
        <span />
        <span />
        <span />
        <i>ConstructOye</i>
      </div>
      <div className="dashboard-content">
        <div className="dashboard-side">
          <b />
          <b />
          <b />
          <b />
        </div>
        <div className="dashboard-main">
          <span className="visual-kicker">CONSTRUCTION ECOSYSTEM</span>
          <div className="visual-title-line" />
          <div className="chart-wrap">
            <div className="chart-labels">
              <span>HIGH</span>
              <span>MED</span>
              <span>LOW</span>
              <span />
            </div>
            <div className="chart-grid">
              {["a", "b", "c", "d", "e", "f", "g"].map((bar) => (
                <div className={`chart-bar bar-${bar}`} key={bar} />
              ))}
            </div>
          </div>
          <div className="visual-bottom">
            <span>PROJECT WORKFLOW</span>
            <span>CONSTRUCTOYE</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileVisual() {
  return (
    <div className="phone-frame">
      <div className="phone-camera" />
      <div className="phone-screen">
        <div className="phone-greeting">
          Good morning<span>✳</span>
        </div>
        <div className="phone-subtitle">A little progress adds up.</div>
        <div className="phone-progress">
          <span />
        </div>
        {[1, 2].map((card) => (
          <div className="phone-card" key={card}>
            <i />
            <b />
            <span />
          </div>
        ))}
        <div className="phone-nav">
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

function CodeVisual() {
  const lines = [
    <><i>01</i><b>const</b> <em>makeItMatter</em> = (idea) =&gt; {"{"}</>,
    <><i>02</i><b>return</b> build(</>,
    <><i>03</i><strong>idea</strong>, {"{"}</>,
    <><i>04</i>quality: <strong>true</strong>,</>,
    <><i>05</i>care: <strong>&apos;always&apos;</strong></>,
    <><i>06</i>);</>,
    <><i>07</i>{"};"}</>,
  ];

  return (
    <div className="code-window">
      <div className="code-top">
        <span />
        <span />
        <span />
        <i>solution.ts</i>
      </div>
      <div className="code-body" aria-hidden="true">
        {lines.map((line, index) => (
          <span
            className={`code-line${index === 1 || index === 3 || index === 4 ? " indent" : ""}${index === 2 || index === 5 ? " indent-more" : ""}`}
            key={index}
          >
            {line}
          </span>
        ))}
      </div>
      <span className="code-stamp">BUILT WITH INTENTION</span>
    </div>
  );
}

function ProjectVisual({ project, index }) {
  const visuals = {
    dashboard: <DashboardVisual />,
    mobile: <MobileVisual />,
    code: <CodeVisual />,
  };
  const isExternalLink = Boolean(project.websiteUrl);

  return (
    <a
      className={`project-visual visual-${project.visual}`}
      href={project.websiteUrl ?? "#contact"}
      aria-label={
        isExternalLink
          ? `Visit ${project.title} website`
          : `Discuss ${project.title}`
      }
      target={isExternalLink ? "_blank" : undefined}
      rel={isExternalLink ? "noreferrer" : undefined}
    >
      {visuals[project.visual]}
      <span className="visual-index">0{index + 1} / 03</span>
    </a>
  );
}

function ProjectCard({ project, index }) {
  return (
    <article
      className={`project-card${index === 0 ? " project-card-featured" : ""}`}
    >
      <ProjectVisual project={project} index={index} />
      <div className="project-details">
        <div>
          <p className="project-type">
            {project.type} <span>·</span> {project.date ?? "YEAR"}
          </p>
          <h3>{project.title}</h3>
          <p className="project-description">{project.description}</p>
          {project.websiteUrl && (
            <div className="project-links" aria-label="Project links">
              <a
                href={project.websiteUrl}
                target="_blank"
                rel="noreferrer"
              >
                Visit website <span aria-hidden="true">↗</span>
              </a>
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noreferrer"
              >
                Google Play <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </div>
        <a
          className="round-link"
          href={project.websiteUrl ?? "#contact"}
          aria-label={
            project.websiteUrl
              ? `Visit ${project.title} website`
              : `Ask about ${project.title}`
          }
          target={project.websiteUrl ? "_blank" : undefined}
          rel={project.websiteUrl ? "noreferrer" : undefined}
        >
          ↗
        </a>
        <ul className="tag-list" aria-label="Technologies used">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

function Work() {
  return (
    <section
      className="work-section section-wrap section-block"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="section-number">01</span> Selected work
          </p>
          <h2 id="work-title">
            A few things
            <br className="mobile-break" /> I&apos;ve worked on
            <span className="accent-text">.</span>
          </h2>
        </div>
        <p className="section-intro">
          A selection of projects where thoughtful decisions meet practical
          outcomes.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard
            project={project}
            index={index}
            key={project.title}
          />
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      className="about-section section-block"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="section-wrap about-layout">
        <div className="about-heading">
          <p className="eyebrow">
            <span className="section-number">02</span> A little about me
          </p>
          <h2 id="about-title">
            Engineer by craft.
            <br />
            Human by <span className="accent-text">default.</span>
          </h2>
        </div>
        <div className="about-copy">
          <p className="about-lead">
            I build user-focused mobile and web applications, from API
            integrations to production releases.
          </p>
          <p>
            My experience spans React Native and web development, backend
            integrations, performance optimization, and Android and iOS
            releases. I enjoy collaborating across teams to ship reliable
            products and keep growing as a full-stack engineer.
          </p>
          <a className="text-link" href="#contact">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="principles" aria-label="Engineering principles">
          {principles.map((principle, index) => (
            <div className="principle" key={principle.title}>
              <span className="principle-number">0{index + 1}</span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
              <span className="principle-icon" aria-hidden="true">
                ↗
              </span>
            </div>
          ))}
        </div>
        <div className="toolkit">
          <p className="mono-label">
            TECHNOLOGIES &amp; TOOLS
          </p>
          <div className="toolkit-items">
            {toolkit.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section
      className="experience-section section-wrap section-block"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="section-number">03</span> The journey
          </p>
          <h2 id="experience-title">
            Experience<span className="accent-text">.</span>
          </h2>
        </div>
        <p className="section-intro">
          Mobile and full-stack product development, from trainee foundations
          to production applications.
        </p>
      </div>
      <div className="experience-list">
        {experience.map((item) => (
          <article className="experience-row" key={item.title}>
            <span className="experience-date">{item.date}</span>
            <div>
              <h3>
                {item.title} <span>·</span> {item.organization}
              </h3>
              <p>{item.description}</p>
            </div>
            <span className="experience-arrow" aria-hidden="true">
              ↗
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="section-wrap contact-inner">
        <div>
          <p className="eyebrow">
            <span className="section-number">04</span> What&apos;s next?
          </p>
          <h2 id="contact-title">
            Have a good one
            <br />
            in <span className="accent-text">mind?</span>
          </h2>
        </div>
        <div className="contact-copy">
          <p>
            Tell me what you&apos;re building, what you&apos;re curious about,
            or just say hello. I&apos;m always glad to meet thoughtful people.
          </p>
          <a
            className="button button-primary contact-button"
            href="mailto:17vinayjaiswal@gmail.com"
          >
            Say hello <span aria-hidden="true">↗</span>
          </a>
          <a
            className="text-link contact-linkedin"
            href="https://www.linkedin.com/in/vinay-jaiswal-40b715194/"
            target="_blank"
            rel="noreferrer"
          >
            Connect on LinkedIn <span aria-hidden="true">↗</span>
          </a>
        </div>
        <span className="contact-decoration" aria-hidden="true">
          ✳
        </span>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-inner">
        <Wordmark footer />
        <span className="footer-note">
          Designed with care. Built with intention.
        </span>
        <span className="footer-copyright">
          © {new Date().getFullYear()} Vinay Jaiswal
        </span>
        <a className="back-to-top" href="#home">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
