import { Fragment, useEffect, useRef, useState } from 'react';
import { CurtainLink, useCurtain } from './navigation.jsx';
import { moveMagnet, resetMagnet, resetTilt, tiltCard, useActiveSection, useCursor, useOrb, useReveal } from './motion.js';
import { projects } from './projects.js';
import Inspirations, { InspirationsPreview } from './Inspirations.jsx';

const skills = ['JavaScript', 'TypeScript', 'React', 'React Native', 'Next.js', 'Node.js', 'Supabase', 'WebSockets', 'Git', 'Linux', 'Neovim', 'AI'];
const navigation = [
  ['work', 'Work'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['github', 'GitHub'],
  ['contact', 'Contact'],
  ['hire-me', 'Hire Me'],
];
const email = 'raat131221@gmail.com';
const linkedin = 'https://www.linkedin.com/in/piyush-kanojiya-b78340358';
const experience = [
  ['DevCollective', 'Developer / Builder', 'Current'],
];
const marquee = 'SOFTWARE · DESIGN · SYSTEMS · MOBILE · WEB · AI ·';
const magnetic = { onMouseMove: moveMagnet, onMouseLeave: resetMagnet };

function Section({ id, label, heading, children }) {
  return (
    <section className="section" id={id}>
      <div className="section-head">
        <div className="section-number">{label}</div>
        <h2 className="section-title">{heading}</h2>
      </div>
      {children}
    </section>
  );
}

function Hero() {
  const orb = useRef(null);
  const { scrollToSection } = useCurtain();
  useOrb(orb);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">Software / Systems / Product</div>
          <h2 className="hero-title">
            {['BUILDING', 'DIGITAL', 'THINGS.'].map(word => (
              <span className="line" key={word}><span>{word}</span></span>
            ))}
          </h2>
          <div className="hero-bottom">
            <p className="hero-description">
              I build modern web and mobile experiences, scalable systems and products designed to feel as good as they function.
            </p>
            <div className="hero-location">Nagpur / India<br />Available for opportunities</div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orb" ref={orb} aria-hidden="true" />
          <a className="hero-work-link" href="#work" onClick={event => scrollToSection(event, 'work')}>
            <span className="hero-work-icon" aria-hidden="true">
              <span className="hero-work-arrow" />
            </span>
            <span>Explore work</span>
          </a>
          <div className="hero-coordinates">21°08' N / 79°05' E</div>
        </div>
      </section>

      <div className="marquee">
        <div className="marquee-track">
          <span>{marquee}</span><span aria-hidden="true">{marquee}</span>
        </div>
      </div>
    </>
  );
}

function ProjectCard({ project }) {
  const headingId = 'project-' + project.slug;

  return (
    <CurtainLink className="project reveal" to={'/projects/' + project.slug} aria-labelledby={headingId}
      onMouseMove={tiltCard} onMouseLeave={resetTilt}>
      <span className="project-bg" aria-hidden="true" />
      <div className="project-top"><span>{project.number}</span><span>{project.cardCategory}</span></div>
      <div className="project-middle">
        <h3 className="project-name" id={headingId} aria-label={project.name}>
          {project.title.map((line, index) => (
            <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>
          ))}
        </h3>
        <p className="project-desc">{project.summary}</p>
        <div className="tags">
          {project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
        </div>
      </div>
      <div className="project-footer">
        <span className="project-index">Open Case Study</span>
        <span className="project-open" aria-hidden="true">↗</span>
      </div>
    </CurtainLink>
  );
}

function GithubSection() {
  const [cells] = useState(() => Array.from({ length: 210 }, () => {
    const value = Math.random();
    return value > .86 ? 'active-3' : value > .70 ? 'active-2' : value > .52 ? 'active-1' : '';
  }));

  return (
    <Section id="github" label="05 — Open Source" heading="GitHub">
      <div className="github-section">
        <div className="github-top"><h2 className="github-title">Activity</h2><span>Contribution map</span></div>
        <div className="github-grid" id="githubGrid" aria-hidden="true">
          {cells.map((color, index) => <div key={index} className={`github-cell ${color}`} />)}
        </div>
        <div className="github-stats"><span>2026</span><span>Building consistently</span><span>Code / Learn / Ship</span></div>
      </div>
      <div className="terminal">
        <div className="terminal-bar">
          <span className="terminal-dot" /><span className="terminal-dot" /><span className="terminal-dot" />
        </div>
        <div className="terminal-body">
          {[
            ['whoami', 'Piyush Kanojiya'],
            ['current_focus', 'React Native · Systems · AI · Product'],
            ['status', 'Building something worth shipping...'],
          ].map(([command, output]) => (
            <Fragment key={command}>
              <div className="terminal-line"><span className="terminal-accent">piyush@dev</span>:~$ {command}</div>
              <div className="terminal-line">{output}</div>
            </Fragment>
          ))}
        </div>
      </div>
    </Section>
  );
}

function Contact({ isDark, toggleTheme }) {
  return (
    <section className="contact" id="contact">
      <div><div className="eyebrow">06 — Contact</div></div>
      <h2 className="contact-title reveal">LET'S<br />TALK.</h2>
      <div className="contact-bottom">
        <a className="contact-email magnetic" href={`mailto:${email}`} {...magnetic}>{email}</a>
        <div className="socials">
          <a className="magnetic" href="https://github.com/inputtext" target="_blank" rel="noreferrer" {...magnetic}>GitHub</a>
          <a className="magnetic" href={linkedin} target="_blank" rel="noreferrer" {...magnetic}>LinkedIn</a>
          <button className="magnetic" id="themeButton" type="button" onClick={toggleTheme} {...magnetic}>
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </div>
    </section>
  );
}

function HireMe() {
  const compose = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: email,
    su: 'Software engineering opportunity',
  });

  return (
    <section className="hire-me" id="hire-me" aria-labelledby="hire-me-title">
      <div className="hire-me-heading">
        <h2 id="hire-me-title" className="reveal">Hire Me</h2>
      </div>
      <div className="hire-me-details">
        <p className="hire-me-availability">Open to software engineering opportunities</p>
        <p>I build web and mobile apps and enjoy working across interfaces, APIs, and the systems that connect them.</p>
        <div className="hire-me-actions">
          <a href={`https://mail.google.com/mail/?${compose}`} target="_blank" rel="noreferrer" aria-label="Email me in Gmail (opens in a new tab)">Email me <span aria-hidden="true">↗</span></a>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
        </div>
        <p>Or email <a href={`mailto:${email}`}>{email}</a></p>
      </div>
    </section>
  );
}

export default function Home({ isDark, toggleTheme }) {
  const root = useRef(null);
  const cursor = useRef(null);
  const [section, setSection] = useState('');
  const [showEasterEgg, setShowEasterEgg] = useState(false);
  const { scrollToSection } = useCurtain();

  useReveal(root, '.reveal', 'visible', .12);
  useActiveSection(root, setSection);
  useCursor(cursor);

  useEffect(() => {
    const updateTitle = () => {
      document.title = document.hidden ? 'Come back 👋 — Piyush' : 'Piyush Kanojiya — Developer';
    };
    updateTitle();
    document.querySelector('meta[name="description"]').content = 'Piyush Kanojiya — Full Stack Developer';
    let typed = '';
    const onKeyDown = event => {
      if (event.key === 'Escape') setShowEasterEgg(false);
      if (event.key.length !== 1) return;
      typed = (typed + event.key.toLowerCase()).slice(-6);
      if (typed === 'piyush') {
        setShowEasterEgg(true);
        typed = '';
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('visibilitychange', updateTitle);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('visibilitychange', updateTitle);
    };
  }, []);

  return (
    <>
      <div className="cursor" aria-hidden="true" ref={cursor} />
      <main className="page" ref={root}>
        <header className="brand">
          <h1>PIYUSH<br />KANOJIYA</h1>
          <div className="brand-meta"><span>Full Stack Developer</span><span>2026 / India</span></div>
        </header>
        <nav className="nav" aria-label="Portfolio">
          {navigation.map(([id, label]) => (
            <a key={id} className="nav-link" href={'#' + id} aria-current={section === id ? 'location' : undefined}
              onClick={event => scrollToSection(event, id)}>
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <Hero />
        <Section id="work" label="01 — Selected Work" heading="Projects">
          <div className="projects">
            {projects.map(project => <ProjectCard key={project.slug} project={project} />)}
            <InspirationsPreview />
          </div>
        </Section>
        <Inspirations />
        <Section id="about" label="02 — About" heading="Who I Am">
          <div className="about-grid">
            <div className="about-side">BASED IN INDIA<br /><br />COMPUTER SCIENCE<br />FULL STACK<br />MOBILE<br />SYSTEMS<br />PRODUCT</div>
            <div className="about-main">
              <p className="about-text reveal">
                I'm <span>Piyush Kanojiya</span> — a developer who likes turning <span className="muted">ambitious ideas</span> into products that feel simple, fast and intentional.
                <br /><br />
                I work across <span className="muted">frontend, backend and mobile,</span> while exploring systems, developer tooling and AI.
              </p>
            </div>
          </div>
        </Section>
        <Section id="skills" label="03 — Stack" heading="Tools">
          <div className="skills">
            {skills.map((skill, index) => (
              <div className="skill reveal" key={skill}>
                <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="skill-name">{skill}</span>
              </div>
            ))}
          </div>
        </Section>
        <Section id="experience" label="04 — Experience" heading="Journey">
          {experience.map(([company, role, date]) => (
            <div className="experience-row reveal" key={company}>
              <div className="experience-company">{company}</div>
              <div className="experience-role">{role}</div>
              <div className="experience-date">{date}</div>
            </div>
          ))}
        </Section>
        <GithubSection />
        <Contact isDark={isDark} toggleTheme={toggleTheme} />
        <HireMe />
        <footer>
          <span>© 2026 Piyush Kanojiya</span>
          <span>Designed + Built with React</span>
          <span>Type PIYUSH for a surprise</span>
        </footer>
      </main>
      <div className={`easter${showEasterEgg ? ' show' : ''}`} id="easter">
        <h2>HELLO,<br />DEVELOPER.</h2>
        <p>You found Piyush's secret layer. Press ESC to escape.</p>
      </div>
    </>
  );
}
