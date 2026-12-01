import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  Database, Monitor, Server, Layers, ShoppingBag, Smartphone, PanelsTopLeft,
  Workflow, GraduationCap, ExternalLink, Download, MapPin, Phone, Sparkles,
  Globe, BriefcaseBusiness, Send, CheckCircle2
} from "lucide-react";
import "./styles.css";

const skills = [
  { name: "HTML5", group: "Frontend", icon: Code2 },
  { name: "CSS3", group: "Frontend", icon: Monitor },
  { name: "JavaScript", group: "Programming", icon: Code2 },
  { name: "React.js", group: "Frontend", icon: Layers },
  { name: "Node.js", group: "Backend", icon: Server },
  { name: "Express.js", group: "Backend", icon: Workflow },
  { name: "MongoDB", group: "Database", icon: Database },
  { name: "GitHub", group: "Tools", icon: Github },
];

const services = [
  { title: "Frontend Development", text: "Building clean, responsive interfaces with HTML, CSS, JavaScript, and React.", icon: PanelsTopLeft, number: "01" },
  { title: "Responsive Web Design", text: "Creating layouts that adapt to mobile, tablet, and desktop screens.", icon: Smartphone, number: "02" },
  { title: "React UI Development", text: "Developing reusable interface components and interactive user experiences.", icon: Layers, number: "03" },
  { title: "Backend Fundamentals", text: "Learning to build server-side functionality with Node.js and Express.js.", icon: Server, number: "04" },
  { title: "REST API Integration", text: "Connecting frontend applications with backend endpoints and data.", icon: Workflow, number: "05" },
  { title: "MongoDB Basics", text: "Working with document-based data storage for web applications.", icon: Database, number: "06" },
  { title: "E-commerce Interfaces", text: "Creating product listing, product detail, and shopping cart experiences.", icon: ShoppingBag, number: "07" },
  { title: "Portfolio Websites", text: "Presenting skills, projects, and professional information online.", icon: Globe, number: "08" },
];

const projects = [
  {
    number: "01",
    title: "E-commerce Website",
    type: "FRONTEND DEVELOPMENT",
    description: "A responsive online shopping frontend with product browsing and a functional shopping cart experience.",
    bullets: ["Home and product listing pages", "Product details and shopping cart", "Update quantities and calculate totals", "Responsive Flexbox and Grid layout"],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    url: "https://github.com/vishnupriyan01",
    visual: "shop"
  },
  {
    number: "02",
    title: "Personal Portfolio Website",
    type: "WEB DEVELOPMENT",
    description: "A personal website designed to introduce my background, highlight technical skills, and showcase projects.",
    bullets: ["About, Skills, Projects, and Contact sections", "Responsive page layout", "Project and professional profile links"],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    url: "https://github.com/vishnupriyan01",
    visual: "portfolio"
  },
];

const navLinks = ["Home", "About", "Skills", "Services", "Experience", "Projects", "Education", "Contact"];

function Heading({ eyebrow, children, center = false }) {
  return (
    <div className={`section-heading ${center ? "center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{children}</h2>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [formMessage, setFormMessage] = useState("");

  const closeMenu = () => setMenuOpen(false);
  const handleContact = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:vishnupriyan3112004@gmail.com?subject=${subject}&body=${body}`;
    setFormMessage("Your email app should open with the message prepared.");
  };

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>VP<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navLinks.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="status-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>K. Vishnupriyan<span className="gradient-dot">.</span></h1>
            <h2>MERN Stack <span>Developer</span></h2>
            <p className="hero-description">
              MCA student and aspiring developer passionate about creating
              responsive, user-friendly web experiences with modern technologies.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contact">Get in touch <Mail size={16} /></a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/vishnupriyan01" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
              <a href="https://linkedin.com/in/vishnu-priyan-k" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
              <a href="mailto:vishnupriyan3112004@gmail.com" aria-label="Email"><Mail size={18} /></a>
              <span className="social-line" />
              <span><MapPin size={14} /> Madurai, Tamil Nadu</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-glow" />
            <div className="portrait-frame"><img src="/profile.webp" alt="K. Vishnupriyan" /></div>
            <div className="floating-card role-card"><span className="float-icon"><Code2 size={17} /></span><div><strong>Web Developer</strong><small>Learning by building</small></div></div>
            <div className="floating-card stack-card"><span className="stack-mark">M</span><div><strong>MERN Stack</strong><small>Modern web technologies</small></div></div>
            <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={14} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <Heading eyebrow="A LITTLE ABOUT ME">Curious mind. <em>Builder's</em> mindset.</Heading>
          <div className="about-grid">
            <div className="about-lead"><span className="big-quote">“</span><p>I enjoy turning ideas into useful, accessible, and responsive web experiences.</p></div>
            <div className="about-text">
              <p>I am an MCA student and aspiring MERN Stack Developer with a foundation in HTML, CSS, and JavaScript. I completed a MERN Stack internship at VINSUP Infotech, where I gained practical exposure to React.js, Node.js, Express.js, MongoDB, and REST APIs.</p>
              <p>I enjoy learning by building, understanding how frontend and backend systems work together, and improving my development skills through practical projects.</p>
              <div className="about-facts">
                <div><span>01</span><strong>Problem solving</strong><small>Learning through practice</small></div>
                <div><span>02</span><strong>Continuous learning</strong><small>Exploring web technologies</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <Heading eyebrow="WHAT I WORK WITH">My <em>toolkit</em>.</Heading>
          <p className="section-intro">Technologies and tools I have learned and used in practice.</p>
          <div className="skills-grid">
            {skills.map(({ name, group, icon: Icon }, index) => (
              <div className="skill-card" key={name}>
                <span className="skill-index">0{index + 1}</span>
                <div className="skill-icon"><Icon size={22} /></div>
                <h3>{name}</h3><p>{group}</p>
              </div>
            ))}
          </div>
          <p className="note-line"><Sparkles size={15} /> I continue to strengthen these skills through hands-on practice.</p>
        </section>

        <section className="section-wrap services-section" id="services">
          <Heading eyebrow="AREAS I AM EXPLORING">What I can <em>work on</em>.</Heading>
          <p className="section-intro">My current development interests and areas of practical learning.</p>
          <div className="services-grid">
            {services.map(({ title, text, icon: Icon, number }) => (
              <article className="service-card" key={number}>
                <div className="service-top"><span>{number}</span><Icon size={22} /></div>
                <h3>{title}</h3><p>{text}</p><span className="service-arrow"><ArrowUpRight size={17} /></span>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <Heading eyebrow="WHERE I'VE LEARNED">Hands-on <em>experience</em>.</Heading>
          <div className="experience-card">
            <div className="experience-date">18 MAY 2026 — 19 JUN 2026</div>
            <div className="experience-main">
              <div className="experience-title-row">
                <div><h3>MERN Stack Intern</h3><p>VINSUP Infotech (P) Ltd.</p></div>
                <span className="experience-badge"><BriefcaseBusiness size={15} /> Internship</span>
              </div>
              <p className="experience-location"><MapPin size={14} /> Kalavasal, Madurai</p>
              <ul>
                <li>Created a login and session system using React.js, Node.js, and Express.js.</li>
                <li>Stored user login details in MongoDB and built REST APIs to save and verify them.</li>
              </ul>
              <div className="tag-row"><span>React.js</span><span>Node.js</span><span>Express.js</span><span>MongoDB</span><span>REST APIs</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <Heading eyebrow="SELECTED WORK">Things I've <em>built</em>.</Heading>
          <p className="section-intro">A selection of projects where I've applied my web development skills.</p>
          <div className="projects-grid">
            {projects.map(project => (
              <article className="project-card" key={project.number}>
                <div className="project-top"><span>PROJECT / {project.number}</span><a href={project.url} target="_blank" rel="noreferrer" aria-label="Open GitHub"><ArrowUpRight size={19} /></a></div>
                <div className={`project-art ${project.visual}`}>
                  <div className="mock-window">
                    <div className="mock-toolbar"><span /><span /><span /><i>VP / {project.visual === "shop" ? "STORE" : "PORTFOLIO"}</i></div>
                    <div className="mock-content"><b /><b /><b /><div className="mock-tiles"><i /><i /><i /></div></div>
                  </div>
                  <span className="art-caption">{project.type}</span>
                </div>
                <h3>{project.title}</h3><p className="project-description">{project.description}</p>
                <ul className="project-details">{project.bullets.map(item => <li key={item}>{item}</li>)}</ul>
                <div className="tag-row">{project.technologies.map(tag => <span key={tag}>{tag}</span>)}</div>
                <a className="project-link" href={project.url} target="_blank" rel="noreferrer">GitHub profile <ExternalLink size={14} /></a>
              </article>
            ))}
          </div>
          <p className="note-line"><Sparkles size={15} /> Replace the profile links with the individual project repository and live demo URLs.</p>
        </section>

        <section className="section-wrap education-section" id="education">
          <Heading eyebrow="ACADEMIC BACKGROUND">My learning <em>journey</em>.</Heading>
          <div className="education-list">
            <div className="education-item">
              <div className="edu-icon"><GraduationCap size={21} /></div>
              <div className="edu-content"><span>2025 — PRESENT</span><h3>Master of Computer Applications (MCA)</h3><p>Madurai Kamaraj University</p><small>Currently pursuing</small></div><b>01</b>
            </div>
            <div className="education-item">
              <div className="edu-icon"><GraduationCap size={21} /></div>
              <div className="edu-content"><span>2022 — 2025</span><h3>Bachelor of Computer Applications (BCA)</h3><p>Yadhava College</p></div><b>02</b>
            </div>
          </div>
        </section>

        <section className="section-wrap certificate-section">
          <div className="certificate-card">
            <div className="certificate-icon"><CheckCircle2 size={25} /></div>
            <div><p className="eyebrow">CERTIFICATION</p><h3>MERN Stack Internship Certificate</h3><p>VINSUP Infotech (P) Ltd. · 2026</p></div>
            <span className="certificate-year">2026</span>
          </div>
        </section>

        <section className="section-wrap contact-section" id="contact">
          <div className="contact-heading">
            <Heading eyebrow="HAVE A PROJECT OR OPPORTUNITY?">Let's make something <em>meaningful</em>.</Heading>
            <p>I'm interested in entry-level opportunities where I can learn, contribute, and grow as a web developer.</p>
            <a className="email-link" href="mailto:vishnupriyan3112004@gmail.com">vishnupriyan3112004@gmail.com <ArrowUpRight size={17} /></a>
          </div>
          <form className="contact-form" onSubmit={handleContact}>
            <label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" /></label>
            <label>Your email<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Enter your email" /></label>
            <label>Message<textarea required rows="4" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me a little about your message..." /></label>
            <button className="button button-primary submit-button" type="submit">Prepare email <Send size={16} /></button>
            {formMessage && <p className="form-message">{formMessage}</p>}
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home">VP<span>.</span></a>
        <p>Designed & built by K. Vishnupriyan</p>
        <div className="footer-socials">
          <a href="https://github.com/vishnupriyan01" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href="https://linkedin.com/in/vishnu-priyan-k" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <a href="mailto:vishnupriyan3112004@gmail.com" aria-label="Email"><Mail size={17} /></a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} K. Vishnupriyan</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
