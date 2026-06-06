import { useState, useEffect } from 'react'
import './index.css'

const data = {
  name: 'PUSHKAR MISHRA',
  title: 'Magento 2 / PHP Backend Developer',
  experience: '4.3+ Years of Experience',
  email: 'pushkar1020mishra@gmail.com',
  phone: '+91 9506844256',
  location: 'Sitapur, Uttar Pradesh – 261135',
  summary:
    'Results-driven Magento 2 / PHP Backend Developer with 4.3+ years of experience designing, building, and optimizing scalable e-commerce solutions. Adept at backend architecture, database design, third-party API integration, and delivering high-performance web applications. Committed to clean, reusable code and modern development best practices.',
  experience_list: [
    {
      company: 'Weknow Technologies',
      role: 'PHP Developer',
      period: 'February 2026 – Present',
      bullets: [
        'Developed and customized ERP solutions for government and college projects.',
        'Built ERP modules using Core PHP and MySQL tailored to business requirements.',
        'Created RESTful APIs for system integrations and data exchange.',
        'Handled reporting, data processing, and backend logic implementation.',
        'Diagnosed, fixed bugs, and optimized queries to improve system performance.',
      ],
    },
    {
      company: 'Sprinix Technolabs',
      role: 'Software Engineer – Magento 2 / PHP Developer | 4.3+ Years',
      period: 'October 2021 – January 2026',
      bullets: [
        'Developed and maintained Magento 2 based e-commerce websites with scalable, production-ready architecture.',
        'Designed and optimized MySQL database schemas tailored to individual project and client requirements.',
        'Built and customized Magento modules, extensions, and themes — including advanced Hyvä theme development.',
        'Implemented Object-Oriented PHP (OOP) principles for robust backend development and maximum code reusability.',
        'Integrated third-party APIs including payment gateways, shipping providers, and various external services.',
        'Collaborated closely with frontend teams to ensure seamless UI/UX integration using JavaScript and jQuery.',
        'Performed code optimization and performance tuning to improve website speed, load times, and efficiency.',
        'Managed version control using Git; handled staging and production deployments with minimal downtime.',
        'Worked proficiently in Linux and Docker environments for both development and production infrastructure setup.',
        'Diagnosed, troubleshot, and resolved bugs, errors, and critical production issues in a timely manner.',
        'Participated in client communication, requirement gathering, sprint planning, and project management activities.',
        'Delivered 5+ full-scale web applications with focus on user experience and e-commerce best practices.',
      ],
    },
  ],
  skills: [
    { label: 'E-Commerce', tags: ['Magento 2', 'Hyvä Theme', 'Custom Module & Extension Development'] },
    { label: 'Languages', tags: ['PHP (OOP)', 'JavaScript', 'jQuery', 'HTML5', 'CSS3'] },
    { label: 'Frameworks', tags: ['Node.js', 'React.js', 'Magento Framework'] },
    { label: 'Database', tags: ['MySQL – Schema Design', 'Query Optimization', 'Performance Tuning'] },
    { label: 'API & Integration', tags: ['RESTful APIs', 'Payment Gateways', 'Shipping APIs', 'Third-party Services'] },
    { label: 'DevOps & Tools', tags: ['Git', 'GitHub', 'Docker', 'Linux (Ubuntu/CentOS)', 'Deployment Pipelines'] },
    { label: 'Other', tags: ['Passport.js', 'MongoDB', 'Multer', 'File Upload Handling & Validation'] },
  ],
  projects: [
    { name: 'Vivo Barefoot', url: 'www.vivobarefoot.com', tech: 'Magento 2', desc: 'International e-commerce platform for a leading minimalist footwear brand.' },
    { name: 'Odop Mart', url: 'odopmart.com', tech: 'Magento 2', desc: 'Multi-vendor marketplace solution with custom module integrations and admin workflows.' },
    { name: 'Bahdos', url: 'www.bahdos.com', tech: 'Magento 2', desc: 'Feature-rich e-commerce store with customized backend logic and third-party integrations.' },
    { name: 'Blanks CA', url: 'www.blanks.ca', tech: 'Magento 2 + Hyvä Theme', desc: 'High-performance Canadian retail store built on Hyvä theme for optimized frontend speed.' },
    { name: 'Tsport CA', url: 'www.tsport.ca', tech: 'Magento 2 + Hyvä Theme', desc: 'Sports retail platform with Hyvä theme and custom Magento module development.' },
    { name: 'Quiz Management System', url: null, tech: 'Node.js, MongoDB, Passport.js, Multer', desc: 'Backend system featuring user authentication, image/file upload handling, and robust validation.' },
  ],
  education: [
    { degree: 'Bachelor of Computer Application (B.C.A.)', institute: 'Integral University, Lucknow', year: '2020' },
    { degree: 'High School (10+2)', institute: 'J.K.G.P.S.V.M Inter College, Laharpur, Sitapur (UP Board)', year: '2014' },
  ],
  languages: [
    { lang: 'English', level: 'Professional Proficiency' },
    { lang: 'Hindi', level: 'Native' },
  ],
}

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className="navbar" style={scrolled ? { boxShadow: '0 4px 30px rgba(0,0,0,0.4)' } : {}}>
      <div className="nav-logo">PM</div>
      <ul className="nav-links">
        {navItems.map(item => (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="hero-content">
        <div className="hero-badge animate-fade-up">Available for Opportunities</div>
        <h1 className="animate-fade-up delay-1">
          <span className="gradient-text">{data.name}</span>
        </h1>
        <p className="hero-subtitle animate-fade-up delay-2">
          {data.title} &bull; {data.experience}
        </p>
        <p className="hero-location animate-fade-up delay-2">📍 {data.location}</p>
        <div className="hero-contact-bar animate-fade-up delay-3">
          <span className="hero-contact-item">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
            {data.email}
          </span>
          <span className="hero-contact-item">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z"/></svg>
            {data.phone}
          </span>
        </div>
        <div className="hero-cta animate-fade-up delay-3">
          <a href="#experience" className="btn-primary">View Experience</a>
          <a href="#contact" className="btn-outline">Contact Me</a>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section" id="about">
      <div className="section-header">
        <div className="section-tag">Professional Summary</div>
        <h2 className="section-title">About Me</h2>
        <div className="section-divider" />
      </div>
      <div className="card">
        <p className="about-text">{data.summary}</p>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="section-header">
        <div className="section-tag">Career</div>
        <h2 className="section-title">Work Experience</h2>
        <div className="section-divider" />
      </div>
      <div className="timeline">
        {data.experience_list.map((exp, i) => (
          <div className="exp-card" key={i}>
            <div className="exp-header">
              <span className="exp-company">{exp.company}</span>
              <span className="exp-period">{exp.period}</span>
            </div>
            <div className="exp-role">{exp.role}</div>
            <ul className="exp-bullets">
              {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="section-header">
        <div className="section-tag">Technical Expertise</div>
        <h2 className="section-title">Technical Skills</h2>
        <div className="section-divider" />
      </div>
      <div className="skills-grid">
        {data.skills.map((s, i) => (
          <div className="skill-row" key={i}>
            <span className="skill-label">{s.label}</span>
            <div className="skill-tags">
              {s.tags.map((t, j) => <span className="skill-tag" key={j}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-header">
        <div className="section-tag">Portfolio</div>
        <h2 className="section-title">Key Projects</h2>
        <div className="section-divider" />
      </div>
      <div className="projects-grid">
        {data.projects.map((p, i) => (
          <div className="project-card" key={i}>
            <div className="project-name">{p.name}</div>
            {p.url && <a href={`https://${p.url}`} target="_blank" rel="noreferrer" className="project-url">🔗 {p.url}</a>}
            <div className="project-tech">{p.tech}</div>
            <p className="project-desc">{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="section" id="education">
      <div className="section-header">
        <div className="section-tag">Academics</div>
        <h2 className="section-title">Education</h2>
        <div className="section-divider" />
      </div>
      <div className="edu-grid">
        {data.education.map((e, i) => (
          <div className="edu-card" key={i}>
            <div className="edu-degree">{e.degree}</div>
            <div className="edu-institute">{e.institute}</div>
            <div className="edu-year">{e.year}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Languages() {
  return (
    <section className="section" id="contact">
      <div className="section-header">
        <div className="section-tag">Communication</div>
        <h2 className="section-title">Languages &amp; Contact</h2>
        <div className="section-divider" />
      </div>
      <div className="lang-row">
        {data.languages.map((l, i) => (
          <div className="lang-item" key={i}>
            <strong>{l.lang}</strong>
            <span>{l.level}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '3rem', display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
        <a href={`mailto:${data.email}`} className="btn-primary">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          Send Email
        </a>
        <a href={`tel:${data.phone}`} className="btn-outline">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16.92z"/></svg>
          Call Now
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <p>Designed &amp; Built by <span>Pushkar Mishra</span> &bull; Magento 2 / PHP Developer</p>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Education />
        <Languages />
      </main>
      <Footer />
    </>
  )
}
