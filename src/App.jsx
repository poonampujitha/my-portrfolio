import React, { useState } from 'react';
import {
  ArrowUpRight, Github, Linkedin, Mail, Phone, MapPin, Download,
  Code2, Terminal, Database, BrainCircuit, ExternalLink, Menu, X,
  BriefcaseBusiness, GraduationCap, Award, Sparkles, ChevronRight
} from 'lucide-react';
import { profile } from './data/profile';
import { projects } from './data/projects';
import { skillGroups } from './data/skills';
import { education, certifications, achievements } from './data/education';

const navItems = [
  ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'],
  ['Education', 'education'], ['Contact', 'contact']
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Poonam Pujitha home">
        <span className="brand-mark">PP</span>
        <span>poonam<span className="brand-dot">.</span></span>
      </a>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
        {open ? <X size={21}/> : <Menu size={21}/>}
      </button>
      <nav className={open ? 'nav-links nav-open' : 'nav-links'}>
        {navItems.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="nav-cta" href={profile.resume} target="_blank" rel="noreferrer">
          Resume <ArrowUpRight size={15}/>
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="availability"><span className="pulse"/> {profile.availability}</div>
        <p className="hero-kicker">HELLO, I'M {profile.fullName.toUpperCase()}</p>
        <h1>Building useful software.<br/><span>Learning by solving.</span></h1>
        <p className="hero-description">{profile.headline} {profile.summary}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
          <a className="button button-secondary" href={profile.resume} target="_blank" rel="noreferrer"><Download size={16}/> View resume</a>
        </div>
        <div className="hero-meta">
          <span><MapPin size={15}/> {profile.location}</span>
          <span><Code2 size={15}/> {profile.role}</span>
        </div>
      </div>
      <div className="hero-visual" aria-label="Decorative software development illustration">
        <div className="orbit orbit-one"/>
        <div className="orbit orbit-two"/>
        <div className="code-window">
          <div className="window-top"><span/><span/><span/><small>developer.js</small></div>
          <div className="code-lines">
            <p><i>01</i><b className="code-purple">const</b> developer = {'{'}</p>
            <p><i>02</i>&nbsp; name: <b className="code-green">'Poonam'</b>,</p>
            <p><i>03</i>&nbsp; focus: <b className="code-green">'Software Engineering'</b>,</p>
            <p><i>04</i>&nbsp; skills: [</p>
            <p><i>05</i>&nbsp;&nbsp; <b className="code-orange">'Java'</b>, <b className="code-orange">'React'</b>,</p>
            <p><i>06</i>&nbsp;&nbsp; <b className="code-orange">'Node.js'</b>, <b className="code-orange">'SQL'</b></p>
            <p><i>07</i>&nbsp; ],</p>
            <p><i>08</i>&nbsp; mindset: <b className="code-green">'Keep building'</b></p>
            <p><i>09</i>{'}'};</p>
          </div>
          <div className="terminal-line"><span>➜</span> npm run build <b>✓ ready</b></div>
        </div>
        <div className="floating-chip chip-top"><BrainCircuit size={16}/> AI + Engineering</div>
        <div className="floating-chip chip-bottom"><Terminal size={16}/> Problem solver</div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section-wrap section-block" id="about">
      <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curious by nature. Building with purpose." description="A quick introduction to my background and what I am working towards."/>
      <div className="about-grid">
        <div className="about-main">
          <p className="lead">{profile.summary}</p>
          <p>I enjoy understanding how applications work end to end—from designing user-facing experiences to building APIs and working with data. I am continuing to strengthen my problem-solving skills and software engineering fundamentals through hands-on projects and consistent practice.</p>
          <div className="about-tags"><span>Software Development</span><span>Backend Engineering</span><span>AI Applications</span></div>
        </div>
        <div className="quick-facts">
          <div className="fact-card"><span className="fact-icon"><GraduationCap/></span><div><small>EDUCATION</small><strong>B.Tech, Information Technology</strong><span>R.V.R. & J.C. College of Engineering</span></div></div>
          <div className="fact-card"><span className="fact-icon"><BriefcaseBusiness/></span><div><small>LOOKING FOR</small><strong>SDE roles & internships</strong><span>Software and technology opportunities</span></div></div>
          <div className="fact-card"><span className="fact-icon"><Sparkles/></span><div><small>INTERESTS</small><strong>Full-stack & AI-powered apps</strong><span>Learning, building, improving</span></div></div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section-wrap section-block" id="skills">
      <SectionHeading eyebrow="WHAT I WORK WITH" title="Technical toolkit" description="Technologies and concepts I have worked with through coursework, practice, and projects."/>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <article className="skill-card" key={group.title}>
            <div className="skill-card-top"><span className="skill-icon">{[<Code2/>,<Terminal/>,<BriefcaseBusiness/>,<Database/>,<Github/>,<BrainCircuit/>][index]}</span><span className="skill-index">0{index + 1}</span></div>
            <h3>{group.title}</h3>
            <div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div>
          </article>
        ))}
      </div>
    </section>
  );
}



function ProjectCard({ project }) {
  const isPhishing = project.name.toLowerCase().includes("phishing");
  const isHireLens = project.name.toLowerCase().includes("hirlens");

  return (
    <article className={`project-showcase-card ${isHireLens ? "project-featured" : ""}`}>
      <div className="project-card-visual">
        <div className="project-visual-top">
          <span className="project-number">{project.number} / 03</span>
          <span className="project-status">{project.status}</span>
        </div>

        <div className="project-visual-content">
          <span className="project-category">{project.category}</span>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
      </div>

      <div className="project-card-body">
        {isPhishing ? (
          <div className="project-highlight">
            <strong>95.39%</strong>
            <span>Model accuracy</span>
            <small>11,054 URLs · 30 features</small>
          </div>
        ) : isHireLens ? (
          <div className="project-highlight">
            <strong>AI-powered</strong>
            <span>Resume & job intelligence</span>
            <small>Resume scoring · Skill-gap detection</small>
          </div>
        ) : (
          <div className="project-highlight">
            <strong>15+ Events</strong>
            <span>Event management platform</span>
            <small>10+ REST APIs</small>
          </div>
        )}

        <div className="project-details">
          <div>
            <h4>WHAT IT DOES</h4>
            <p>{project.solution}</p>
          </div>
        </div>

        <div className="project-features">
          <h4>KEY FEATURES</h4>
          {project.features.slice(0, 4).map((feature) => (
            <div className="project-feature" key={feature}>
              <span>↗</span>
              {feature}
            </div>
          ))}
        </div>

        {/* Tech stack moved to the bottom */}
        <div className="project-card-footer">
          <div className="project-tech">
            <div className="project-tech-label">TECH STACK</div>
            <div className="project-visual-bottom">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          <div className="project-card-links">
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub
              </a>
            )}

            {project.demo && (
              <a
                className="project-live-link"
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}


function Projects() {
  return (
    <section className="section-wrap section-block" id="projects">
      <SectionHeading
        eyebrow="MY WORK"
        title="Projects I've built."
        description="A selection of software engineering and machine learning projects, demonstrating practical problem-solving and development skills."
      />

      <div className="projects-showcase">
        {projects.map((project) => (
          <ProjectCard key={project.number} project={project} />
        ))}
      </div>
      <div className="projects-bottom-note">
        <span>MORE THAN JUST CODE.</span>
        <p>Each project is an opportunity to learn, solve a problem, and build something useful.</p>
      </div>
    </section>
  );
}


function Education() {
  return (
    <section className="section-wrap section-block" id="education">
      <SectionHeading eyebrow="MY BACKGROUND" title="Education & recognition" description="Academic foundation, certifications, and activities beyond the classroom."/>
      <div className="education-grid">
        <div className="timeline">
          {education.map(item => <article className="education-item" key={item.degree}><span className="timeline-dot"/><div className="education-heading"><h3>{item.degree}</h3><span>{item.period}</span></div><p>{item.institution}</p><strong>{item.score}</strong></article>)}
        </div>
        <div className="credentials">
          <div className="credential-block"><div className="credential-heading"><Award/><h3>Certifications</h3></div>{certifications.map(item => <div className="credential-row" key={item}>{item}<ArrowUpRight size={14}/></div>)}</div>
          <div className="credential-block"><div className="credential-heading"><Sparkles/><h3>Achievements & activities</h3></div>{achievements.map(item => <p className="achievement" key={item}>{item}</p>)}</div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-wrap contact-inner">
        <div><span className="eyebrow">LET'S CONNECT</span><h2>Have an opportunity<br/><span>or a problem to solve?</span></h2><p>I am interested in software engineering roles and internships. Feel free to reach out.</p></div>
        <div className="contact-links">
          <a href={`mailto:${profile.email}`}><span><Mail/></span><div><small>EMAIL</small><strong>{profile.email}</strong></div><ArrowUpRight/></a>
          <a href={`tel:${profile.phone.replaceAll(' ', '')}`}><span><Phone/></span><div><small>PHONE</small><strong>{profile.phone}</strong></div><ArrowUpRight/></a>
          <a href={profile.github} target="_blank" rel="noreferrer"><span><Github/></span><div><small>GITHUB</small><strong>View code & repositories</strong></div><ArrowUpRight/></a>
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer"><span><Linkedin/></span><div><small>LINKEDIN</small><strong>Connect professionally</strong></div><ArrowUpRight/></a>}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return <footer className="site-footer"><div className="section-wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark">PP</span><span>poonam<span className="brand-dot">.</span></span></a><span>Designed & built by Poonam Pujitha</span><a href="#home">Back to top ↑</a></div></footer>;
}

export default function App() {
  return <><Header/><main><Hero/><div className="hero-divider"/><About/><Skills/><Projects/><Education/><Contact/></main><Footer/></>;
}
