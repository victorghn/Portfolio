const { useState, useEffect, useRef } = React;

const PROJECTS = [
  {
    id: "01",
    name: "MastaBoat",
    tag: "WEB DESIGN · UI",
    desc: "Site de location de yachts de luxe sur la Côte d'Azur. Booking, catalogue de flotte, expérience premium.",
    img: "arriere plan projet 1.png",
    color: "#CAFF00",
    href: "https://mastaboat.netlify.app/",
    status: null,
  },
  {
    id: "02",
    name: "Kova Studio",
    tag: "BRANDING · WEB DESIGN",
    desc: "Identité visuelle et site vitrine pour un studio de tatouage parisien. Noir, brutal, typographie forte.",
    img: "arriere plan projet 3.png",
    color: "#FF3D3D",
    href: "#",
    status: "EN COURS",
  },
  {
    id: "03",
    name: "Pulse",
    tag: "UI DESIGN · REACT",
    desc: "Dashboard de suivi de performances sportives. Données en temps réel, animations fluides, design sombre.",
    img: "arriere plan projet 2.png",
    color: "#BD00FF",
    href: "#",
    status: "EN COURS",
  },
];

function Loader({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1600);
    return () => clearTimeout(t);
  }, []);
  return null;
}

function Nav() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Projets", href: "#projets" },
    { label: "À propos", href: "#apropos" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav className="nav">
        <a href="#" className="nav-logo">V<span className="dot-accent">.</span></a>
        <ul className={`nav-links ${open ? "open" : ""}`}>
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
        <button className={`burger ${open ? "open" : ""}`} onClick={() => setOpen(!open)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>
      {open && <div className="nav-overlay" onClick={() => setOpen(false)} />}
    </>
  );
}

function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-robot-wrap">
        <img src="hero-robot.png" alt="" className="hero-robot" aria-hidden="true" />
        <div className="hero-robot-glow" />
      </div>

      <div className="hero-badge">DISPONIBLE POUR DES PROJETS</div>

      <div className="hero-content">
        <h1 className="hero-title">
          <span className="line">VICTOR</span>
          <span className="line accent-stroke">WEB</span>
          <span className="line">DEV.</span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-desc">
            Étudiant en informatique à Epitech.<br />
            Je crée des sites qui claquent.
          </p>
          <a href="#projets" className="hero-cta">
            Voir mes projets
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12M10 4l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={project.href}
      className={`projet-card ${hovered ? "hovered" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ "--card-accent": project.color }}
    >
      <div className="card-num">{project.id}</div>
      {project.status && <div className="card-status">{project.status}</div>}
      <div className="card-img-wrap">
        <img src={project.img} alt={project.name} className="card-img" />
        <div className="card-img-overlay" />
      </div>
      <div className="card-body">
        <span className="card-tag">{project.tag}</span>
        <h3 className="card-name">{project.name}</h3>
        <p className="card-desc">{project.desc}</p>
        <span className={`card-link ${project.status ? "card-link--wip" : ""}`}>
          {project.status ? "Bientôt disponible" : "Voir le projet →"}
        </span>
      </div>
    </a>
  );
}

function Projects() {
  return (
    <section className="projets" id="projets">
      <div className="section-head">
        <span className="section-eyebrow">MES TRAVAUX</span>
        <h2 className="section-title">PROJETS<span className="accent">.</span></h2>
      </div>
      <div className="projets-grid">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}

function About() {
  const skills = ["HTML / CSS", "JavaScript", "React", "UI Design", "Figma", "Git"];

  return (
    <section className="about" id="apropos">
      <div className="about-inner">
        <div className="about-left">
          <span className="section-eyebrow">QUI SUIS-JE</span>
          <h2 className="about-title">
            Passionné<br />
            de web<span className="accent">.</span>
          </h2>
          <p className="about-text">
            Je m'appelle Victor, étudiant à Epitech en développement logiciel.
            Je conçois des interfaces soignées et des projets web qui allient
            design et technique.
          </p>
          <a href="#contact" className="hero-cta about-cta">Me contacter →</a>
        </div>
        <div className="about-right">
          <div className="skills-label">STACK &amp; OUTILS</div>
          <ul className="skills-list">
            {skills.map((s, i) => (
              <li key={s} className="skill-item">
                <span className="skill-num">0{i + 1}</span>
                <span className="skill-name">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <span className="section-eyebrow">CONTACT</span>
        <h2 className="contact-title">
          ON TRAVAILLE<br />ENSEMBLE<span className="accent">?</span>
        </h2>
        <a href="mailto:victor.gaghniyan@epitech.eu" className="contact-mail">
          victor.gaghniyan@epitech.eu
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span>© 2025 Victor</span>
      <span>FAIT AVEC ❤️ &amp; REACT</span>
    </footer>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loader = document.getElementById("loader");
    if (loaded && loader) {
      loader.classList.add("hide");
      setTimeout(() => loader.remove(), 600);
    }
  }, [loaded]);

  return (
    <>
      <Loader onDone={() => setLoaded(true)} />
      <div className={`site ${loaded ? "visible" : ""}`}>
        <Nav />
        <Hero />
        <Projects />
        <About />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
