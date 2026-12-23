import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Github,
  Download,
  MapPin,
  Code2,
  Sparkles,
  ShieldCheck,
  CloudSun,
  Database,
  Users,
  Menu,
  X,
  Linkedin,
  Mail,
  Calculator,
  GraduationCap,
  Croissant,
  ScanLine,
} from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
const portrait = { url: "/sanjana-portrait.jpeg" };
const resume = { url: "/Sanjana_M_Fullstack_Developer.docx" };
import { projects, skillGroups } from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Sanjana M — Fullstack Developer" },
      {
        name: "description",
        content:
          "Sanjana M is a fullstack developer in Gothenburg, Sweden, building web applications with JavaScript, React, Python, Node.js, and SQL.",
      },
      { property: "og:title", content: "Sanjana M — Fullstack solutions. Thoughtfully built." },
      {
        property: "og:description",
        content:
          "Explore fullstack applications, API integration, database design, and test automation by Sanjana M.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<(typeof projects)[number] | null>(null);
  const dialogBody = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div className="portfolio" data-testid={ready ? "portfolio-ready" : "portfolio-loading"}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <a href="#home" className="wordmark" aria-label="Sanjana M home">
          Sanjana M
        </a>
        <nav aria-label="Main navigation" className={menuOpen ? "main-nav is-open" : "main-nav"}>
          {["About", "Projects", "Experience"].map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>
      <main id="main">
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> FULLSTACK DEVELOPER · QUALITY-FIRST THINKER
            </div>
            <h1>
              Fullstack solutions.
              <br />
              <span>Thoughtfully built.</span>
            </h1>
            <p className="hero-intro">
              Hi, I’m <strong>Sanjana.</strong> I connect intuitive interfaces, application logic,
              and well-structured data to bring ideas to life.
            </p>
            <p className="hero-description">
              A fullstack developer with a quality-first mindset — building across the frontend and
              backend, with reliable APIs, databases, and automated tests.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button primary-button">
                Explore my work <ArrowUpRight size={18} />
              </a>
              <a
                href={resume.url}
                download="Sanjana_M_Fullstack_Developer.docx"
                className="resume-link"
              >
                Download resume <Download size={16} />
              </a>
            </div>
            <div className="hero-location">
              <MapPin size={15} /> Gothenburg, Sweden <span>·</span> Made with care, tested with
              purpose
            </div>
          </div>
          <div className="portrait-composition">
            <span className="portrait-spark" aria-hidden="true">
              ✳
            </span>
            <div className="portrait-frame">
              <img src={portrait.url} alt="Sanjana M, fullstack developer" fetchPriority="high" />
              <span className="portrait-caption">A CURIOUS MIND. A BUILDER AT HEART.</span>
            </div>
            <div className="portrait-note">
              <Code2 size={20} />
              <div>
                Clean code.
                <br />
                <strong>Human experiences.</strong>
              </div>
            </div>
          </div>
          <a href="#about" className="scroll-cue">
            <ArrowDown size={15} /> A LITTLE MORE ABOUT ME
          </a>
        </section>
        <div className="tech-ribbon">
          <div className="section-shell ribbon-inner">
            <span>MY EVERYDAY TOOLKIT</span>
            {["JavaScript", "Python", "React", "Node.js", "MySQL"].map((item) => (
              <span className="ribbon-tech" key={item}>
                <span aria-hidden="true">✳</span>
                {item}
              </span>
            ))}
          </div>
        </div>
        <section id="about" className="section-shell about-section">
          <div>
            <div className="eyebrow section-label">ABOUT ME</div>
            <h2>
              Curiosity drives me.
              <br />
              <span>Quality grounds me.</span>
            </h2>
          </div>
          <div className="about-copy">
            <p>
              I’m a detail-driven developer who loves figuring out how things work, why they break,
              and how to make them better.
            </p>
            <p>
              My work spans user-friendly interfaces, backend application logic, API integration,
              and relational database design. With JavaScript and Python, I connect these layers
              into practical web applications — and use automated testing and CI/CD to support
              reliable delivery.
            </p>
            <div className="values">
              <span>
                <Sparkles size={16} /> Thoughtful design
              </span>
              <span>
                <ShieldCheck size={16} /> Reliable by default
              </span>
            </div>
          </div>
        </section>
        <section id="projects" className="projects-section">
          <div className="section-shell">
            <div className="section-heading">
              <div>
                <div className="eyebrow section-label">
                  ALL PROJECTS · {projects.length} PROJECTS
                </div>
                <h2>
                  Ideas, brought <span>to life.</span>
                </h2>
              </div>
              <p>
                Applications, databases, and interactive experiences.
                <br />
                Illustrative previews · Click to explore each project.
              </p>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article key={project.title} className="project-card">
                  <button
                    className={`project-art art-${project.kind}`}
                    aria-label={`Explore ${project.title}`}
                    onClick={() => setSelected(project)}
                  >
                    <ProjectArtwork kind={project.kind} />
                    <span className="art-open">
                      <ArrowUpRight size={20} />
                    </span>
                  </button>
                  <div className="project-meta">
                    <span>{project.category}</span>
                    <span>{project.year}</span>
                  </div>
                  <button className="project-title" onClick={() => setSelected(project)}>
                    {project.title}
                    <ArrowUpRight size={21} />
                  </button>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                </article>
              ))}
            </div>
            <div className="more-projects">
              <a
                className="button outline-button"
                href="https://github.com/sanjanamathi18?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} /> All repositories <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </section>
        <section id="experience" className="section-shell experience-section">
          <div className="section-heading">
            <div>
              <div className="eyebrow section-label">EXPERIENCE & EDUCATION</div>
              <h2>
                Fullstack thinking.
                <br />
                <span>A foundation in quality.</span>
              </h2>
            </div>
          </div>
          <div className="experience-grid">
            <div className="experience-main">
              <span className="small-label">PROFESSIONAL EXPERIENCE</span>
              <article className="timeline-entry">
                <div className="timeline-top">
                  <span>Commitify AB</span>
                  <span>2024–2025 · 4 months</span>
                </div>
                <h3>Test Automation Engineer</h3>
                <span className="internship-label">LIA internship</span>
                <p>
                  Built and maintained automated UI and end-to-end tests, verified APIs and user
                  flows, and integrated quality checks into CI pipelines with Jenkins and Docker.
                </p>
                <div className="tags">
                  <span>Test automation</span>
                  <span>API testing</span>
                  <span>Playwright (TS)</span>
                  <span>Pytest</span>
                  <span>Docker</span>
                  <span>Jenkins</span>
                  <span>CI/CD</span>
                </div>
              </article>
            </div>
            <div className="education">
              <span className="small-label">ALWAYS LEARNING</span>
              <article>
                <span>2024–2025</span>
                <h3>Technical Tester (YH)</h3>
                <p>JENSEN YH · Gothenburg, Sweden</p>
              </article>
              <article>
                <span>2012–2016</span>
                <h3>B.E. Electronics & Communication</h3>
                <p>Anna University · India</p>
              </article>
              <article>
                <span>2023</span>
                <h3>Swedish · Course D</h3>
                <p>Gothenburg, Sweden</p>
              </article>
            </div>
          </div>
        </section>
        <section className="skills-section">
          <div className="section-shell">
            <div className="eyebrow section-label">SKILLS & TOOLS</div>
            <h2>
              Across the stack.
              <br />
              <span>Behind every layer.</span>
            </h2>
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="contact" className="contact-section section-shell">
          <div className="eyebrow section-label">LET’S CONNECT</div>
          <h2>
            Good things start
            <br />
            with <span>a conversation.</span>
            <span className="contact-star" aria-hidden="true">
              ✳
            </span>
          </h2>
          <p>
            Have a web application in mind, a fullstack opportunity to share,
            <br />
            or just want to say hello? I’d love to hear from you.
          </p>
          <a className="contact-email" href="mailto:sanjuvimal@icloud.com">
            sanjuvimal@icloud.com <ArrowUpRight />
          </a>
          <div className="contact-links">
            <a href="https://github.com/sanjanamathi18" target="_blank" rel="noopener noreferrer">
              <Github size={16} /> GitHub <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/msanjana18"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} />
            </a>
            <a href={resume.url} download="Sanjana_M_Fullstack_Developer.docx">
              <Download size={16} /> Resume
            </a>
            <span>
              <MapPin size={16} /> Gothenburg, Sweden
            </span>
          </div>
        </section>
      </main>
      <footer className="section-shell">
        <a href="#home" className="wordmark">
          Sanjana M
        </a>
        <p>© 2026 Sanjana M. Built with curiosity & care.</p>
        <a href="#home">
          Back to top <ArrowUpRight size={14} />
        </a>
      </footer>
      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent
          className="project-dialog"
          onOpenAutoFocus={(event) => {
            // The first link is at the bottom, so focusing it would open the dialog scrolled down.
            event.preventDefault();
            dialogBody.current?.focus();
          }}
        >
          {selected && (
            <div
              className="dialog-body"
              ref={dialogBody}
              tabIndex={0}
              role="region"
              aria-label={`About ${selected.title}`}
            >
              <span className="eyebrow">
                {[selected.category, selected.year].filter(Boolean).join(" · ")}
              </span>
              <DialogTitle className="dialog-title">{selected.title}</DialogTitle>
              <DialogDescription className="dialog-description">
                {selected.description}
              </DialogDescription>
              <section className="dialog-section">
                <h3>Objective</h3>
                <p>{selected.objective}</p>
              </section>
              <section className="dialog-section">
                <h3>Solution</h3>
                <ul>
                  {selected.solution.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <section className="dialog-section">
                <h3>What I learned</h3>
                <ul>
                  {selected.learnings.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
              <div className="tags">
                {selected.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              {selected.sourceUrl && (
                <a
                  href={selected.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button outline-button"
                >
                  <Github size={16} /> View source on GitHub <ArrowUpRight size={16} />
                </a>
              )}
              <p className="dialog-footnote">Want to know more about this project? Let’s talk.</p>
              <a href="mailto:sanjuvimal@icloud.com" className="button primary-button">
                <Mail size={16} /> Ask about this project
              </a>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ProjectArtwork({ kind }: { kind: string }) {
  if (kind === "organisation-app")
    return (
      <div
        className="organisation-browser"
        data-testid="organisation-browser-preview"
        aria-hidden="true"
      >
        <div className="organisation-browser-bar">
          <span className="browser-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="browser-address">organisation / dashboard</span>
          <span>↻</span>
        </div>
        <div className="organisation-app-body">
          <div className="organisation-app-nav">
            <span>
              <Database size={12} /> Organisation
            </span>
            <span>Overview · Employees · Departments</span>
          </div>
          <div className="organisation-app-heading">
            <div>
              <small>YOUR WORKSPACE, CONNECTED</small>
              <h4>Organisation overview</h4>
            </div>
            <span>+ Add employee</span>
          </div>
          <div className="organisation-app-stats">
            <div>
              Employees<strong>24</strong>
            </div>
            <div>
              Departments<strong>4</strong>
            </div>
            <div>
              Locations<strong>3</strong>
            </div>
          </div>
          <div className="organisation-app-table">
            <div>
              <b>Employee</b>
              <b>Department</b>
              <b>Status</b>
            </div>
            {[
              ["Alex Morgan", "Engineering"],
              ["Sam Taylor", "Design"],
              ["Jamie Lee", "Operations"],
            ].map(([name, department]) => (
              <div key={name}>
                <span>{name}</span>
                <span>{department}</span>
                <span className="organisation-app-status">Active</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  if (kind === "products")
    return (
      <div className="concept-preview" aria-hidden="true">
        <Database size={38} strokeWidth={1.3} />
        <h4>Product management</h4>
        <p>Node.js · Express · MySQL</p>
        <div>
          <span>REST API</span>
          <span>Product search</span>
          <span>API testing</span>
        </div>
      </div>
    );
  if (kind === "calculator")
    return (
      <div className="calculator-preview" aria-hidden="true">
        <div className="calculator-label">
          <Calculator size={14} /> node calculator
        </div>
        <div className="calculator-display">
          <span>12 + 8</span>
          <strong>20</strong>
        </div>
        <div className="calculator-keys">
          {["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "C", "0", "=", "+"].map(
            (key) => (
              <span key={key}>{key}</span>
            ),
          )}
        </div>
        <div className="calculator-tested">
          <ShieldCheck size={12} /> Unit &amp; integration testing
        </div>
      </div>
    );
  if (["students", "bakery", "testing", "imaging"].includes(kind)) {
    const content =
      kind === "students"
        ? {
          Icon: GraduationCap,
          title: "Student management",
          subtitle: "Python · Fullstack development",
          points: ["Student data", "Business logic", "Unit testing"],
        }
        : kind === "bakery"
          ? {
            Icon: Croissant,
            title: "Bakery digitalisation",
            subtitle: "From business needs to a prototype",
            points: ["Requirements", "Acceptance criteria", "Usability"],
          }
          : kind === "testing"
            ? {
              Icon: ShieldCheck,
              title: "E-commerce quality",
              subtitle: "Functional & exploratory testing",
              points: ["User journeys", "Bug reports", "UX improvements"],
            }
            : {
              Icon: ScanLine,
              title: "Robust dynamic imaging",
              subtitle: "HDR image enhancement",
              points: ["Merge exposures", "SLIC segmentation", "Remove motion"],
            };
    return (
      <div className="concept-preview" aria-hidden="true">
        <content.Icon size={38} strokeWidth={1.3} />
        <h4>{content.title}</h4>
        <p>{content.subtitle}</p>
        <div>
          {content.points.map((point) => (
            <span key={point}>{point}</span>
          ))}
        </div>
      </div>
    );
  }
  if (kind === "weather")
    return (
      <div className="weather-preview">
        <div className="preview-top">
          <span>
            <CloudSun size={14} /> weather now
          </span>
          <span>Gothenburg ↗</span>
        </div>
        <div className="weather-main">
          <div>
            <small>Monday, 22 June</small>
            <strong>
              21<span>°</span>
            </strong>
            <span>Partly cloudy</span>
          </div>
          <CloudSun className="weather-icon" strokeWidth={1} />
        </div>
        <div className="forecast">
          {["Tue", "Wed", "Thu", "Fri", "Sat"].map((day, i) => (
            <div key={day}>
              <span>{day}</span>
              <CloudSun size={20} />
              <b>{[22, 19, 20, 23, 21][i]}°</b>
            </div>
          ))}
        </div>
      </div>
    );
  if (kind === "users")
    return (
      <div className="users-preview">
        <div className="mini-sidebar">
          <Users size={18} />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="users-body">
          <div className="preview-top">
            <b>User overview</b>
            <span>+ Add user</span>
          </div>
          <div className="user-stats">
            <div>
              Total users<b>128</b>
            </div>
            <div>
              Active users<b>112</b>
            </div>
            <div>
              New this month<b>16</b>
            </div>
          </div>
          <div className="user-table">
            <div className="user-row table-head">
              <span>Name</span>
              <span>Role</span>
              <span>Status</span>
            </div>
            {["Alex Johnson", "Emma Wilson", "James Parker"].map((name) => (
              <div className="user-row" key={name}>
                <span>
                  <i />
                  {name}
                </span>
                <span>Member</span>
                <span className="active-user">Active</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  if (kind === "games")
    return (
      <div className="games-preview">
        <div>
          <span className="game-kicker">A LITTLE FRIENDLY COMPETITION</span>
          <h4>Your next move.</h4>
          <p>You against the computer.</p>
          <span className="game-pill">
            Your turn <span>↗</span>
          </span>
        </div>
        <div className="tic-board">
          {["X", "O", "", "", "X", "", "", "", "O"].map((cell, i) => (
            <span key={i} className={cell === "O" ? "tic-o" : ""}>
              {cell}
            </span>
          ))}
        </div>
      </div>
    );
  return (
    <div className="database-preview">
      <div className="db-title">
        <Database size={17} /> Organisation <span>schema / overview</span>
      </div>
      <div className="schema">
        <div className="schema-table">
          <b>employees</b>
          <span>⌑ employee_id</span>
          <span>name</span>
          <span>department_id</span>
        </div>
        <span className="schema-connector" />
        <div className="schema-table">
          <b>departments</b>
          <span>⌑ department_id</span>
          <span>department_name</span>
          <span>location</span>
        </div>
      </div>
      <div className="db-caption">
        <span className="status-dot" /> Connected. Structured. Reliable.
      </div>
    </div>
  );
}
