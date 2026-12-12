import { useEffect, useMemo, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUp,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react'
import { approach, articles, firm, industries, services } from './data'
import './App.css'

const nav = [
  ['/', 'Home'],
  ['/about', 'About Us'],
  ['/services', 'Services'],
  ['/team', 'Our Team'],
  ['/insights', 'Insights'],
  ['/careers', 'Careers'],
  ['/contact', 'Contact'],
]

const MotionLink = motion(Link)

function Reveal({
  children,
  className,
  delay = 0,
  direction = 'up',
}: {
  children: ReactNode
  className: string
  delay?: number
  direction?: 'up' | 'left' | 'right'
}) {
  const reduceMotion = useReducedMotion()
  const offset = direction === 'left' ? -18 : direction === 'right' ? 18 : 0
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, x: offset, y: direction === 'up' ? 18 : 0 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.16, margin: '0px 0px -32px 0px' }}
      transition={{ duration: 0.58, delay: reduceMotion ? 0 : delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''}`}>
      <div className="container nav-wrap">
        <Link className="brand" to="/" aria-label={`${firm.name} home`} onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true"><span>V</span></span>
          <span className="brand-copy">
            <strong>{firm.name}</strong>
            <small>{firm.type}</small>
          </span>
        </Link>
        <button className="menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={`nav ${open ? 'nav-open' : ''}`} aria-label="Main navigation">
          {nav.map(([href, label]) => (
            <NavLink key={href} to={href} end={href === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
          <Link className="nav-contact" to="/contact" onClick={() => setOpen(false)}>Enquire <ArrowRight size={15} /></Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand brand-light">
            <span className="brand-mark" aria-hidden="true"><span>V</span></span>
            <span className="brand-copy"><strong>{firm.name}</strong><small>{firm.type}</small></span>
          </div>
          <p>Professional chartered accountancy and financial advisory services, grounded in accuracy and discretion.</p>
        </div>
        <div>
          <h3>Firm</h3>
          <Link to="/about">About Us</Link>
          <Link to="/team">Our Team</Link>
          <Link to="/careers">Careers</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Services</h3>
          {services.slice(0, 4).map((service) => <Link key={service.title} to="/services">{service.title}</Link>)}
        </div>
        <div>
          <h3>Office</h3>
          <p>{firm.address}</p>
          <a href={`tel:${firm.phone.replace(/\[|\]/g, '')}`}>{firm.phone}</a>
          <a href={`mailto:${firm.email}`}>{firm.email}</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} {firm.name}. All rights reserved.</span>
        <span><Link to="/privacy">Privacy</Link> <Link to="/disclaimer">Disclaimer</Link> <a href="https://www.icai.org/" target="_blank" rel="noreferrer">ICAI</a></span>
      </div>
    </footer>
  )
}

function PageHero({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) {
  const reduceMotion = useReducedMotion()
  return (
    <section className="page-hero">
      <div className="container">
        <motion.p initial={reduceMotion ? false : { opacity: 0, y: 10 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} className="eyebrow">{eyebrow}</motion.p>
        <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ delay: 0.08 }}>{title}</motion.h1>
        <motion.p initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ delay: 0.16 }} className="page-hero-copy">{copy}</motion.p>
      </div>
    </section>
  )
}

function SectionHeading({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

function HeroVisual() {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      className="hero-visual"
      initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
      animate={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.9 }}
    >
      <div className="visual-grid" />
      <div className="orbit orbit-one"><span /></div>
      <div className="orbit orbit-two"><span /></div>
      <div className="glass-sphere">
        <div className="sphere-ring" />
        <div className="sphere-core">₹</div>
      </div>
      <motion.div className="data-card data-card-main" animate={reduceMotion ? undefined : { y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
        <div className="data-card-head"><span>Financial review</span><ShieldCheck size={16} /></div>
        <div className="mini-chart" aria-hidden="true">
          {[38, 52, 46, 68, 61, 82, 74].map((height, i) => <span key={i} style={{ height: `${height}%` }} />)}
        </div>
        <div className="data-card-foot"><span>Quarter review</span><strong>Current</strong></div>
      </motion.div>
      <motion.div className="data-card data-card-note" animate={reduceMotion ? undefined : { y: [0, 7, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}>
        <span className="note-icon"><Check size={14} /></span>
        <div><small>Compliance status</small><strong>Records reviewed</strong></div>
      </motion.div>
    </motion.div>
  )
}

function Home() {
  const reduceMotion = useReducedMotion()
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
          >
            <p className="eyebrow">Chartered Accountancy &amp; Advisory</p>
            <h1>Clarity in Numbers.<br /><span>Confidence in Every Decision.</span></h1>
            <p className="hero-lead">Professional chartered accountancy, taxation, audit and financial advisory services built around accuracy, integrity and informed decision-making.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/contact">Speak with an Adviser <ArrowRight size={17} /></Link>
              <Link className="button button-secondary" to="/services">Explore Services</Link>
            </div>
            <div className="hero-trust"><ShieldCheck size={18} /><span>Professional services with documented, considered processes</span></div>
          </motion.div>
          <HeroVisual />
        </div>
      </section>

      <section className="overview section">
        <Reveal className="container overview-grid">
          <div className="overview-label"><span>01</span><p>Firm Overview</p></div>
          <div className="overview-content">
            <SectionHeading eyebrow="About Vistara Advisors" title="A considered approach to financial clarity." copy="Vistara Advisors provides professional support across accounting, taxation, assurance and regulatory matters. The firm is structured around careful review, transparent communication and respect for client confidentiality." />
            <div className="overview-facts">
              <div><small>Practice</small><strong>{firm.type}</strong></div>
              <div><small>Established</small><strong>{firm.established}</strong></div>
              <div><small>Office</small><strong>{firm.city}, {firm.state}</strong></div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="services-section section">
        <Reveal className="container">
          <div className="heading-row">
            <SectionHeading eyebrow="Professional Services" title="Expertise organised around your needs." />
            <Link className="text-link" to="/services">View all services <ArrowRight size={16} /></Link>
          </div>
          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <MotionLink
                  className="service-card"
                  to="/services"
                  key={service.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.16 }}
                  transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.055, ease: 'easeOut' }}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.99 }}
                >
                  <div className="service-card-top"><span className="service-number">{String(index + 1).padStart(2, '0')}</span><Icon size={24} /></div>
                  <h3>{service.title}</h3>
                  <p>{service.short}</p>
                  <span className="card-arrow"><ArrowRight size={17} /></span>
                </MotionLink>
              )
            })}
          </div>
        </Reveal>
      </section>

      <section className="approach-section section">
        <Reveal className="container approach-grid">
          <SectionHeading eyebrow="Our Approach" title="A clear, disciplined professional process." copy="Each engagement is approached according to its scope, available information and applicable professional requirements." />
          <div className="timeline">
            {approach.map(([number, title, copy]) => (
              <motion.div
                className="timeline-item"
                key={number}
                initial={reduceMotion ? false : { opacity: 0, x: 14 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: reduceMotion ? 0 : Number(number) * 0.05, ease: 'easeOut' }}
              >
                <span>{number}</span>
                <div><h3>{title}</h3><p>{copy}</p></div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </section>

      <section className="industries-section section">
        <Reveal className="container">
          <SectionHeading eyebrow="Industries" title="Perspective across varied business environments." />
          <div className="industry-grid">
            {industries.map(({ name, icon: Icon }) => (
              <motion.div
                className="industry-card"
                key={name}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: reduceMotion ? 0 : industries.findIndex((item) => item.name === name) * 0.045, ease: 'easeOut' }}
                whileHover={reduceMotion ? undefined : { y: -2 }}
              >
                <Icon size={20} aria-hidden="true" /><span>{name}</span>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </section>

      <InsightsPreview />

      <section className="contact-band">
        <Reveal className="container contact-band-inner">
          <div><p className="eyebrow eyebrow-light">Begin a Conversation</p><h2>For professional enquiries and assistance.</h2></div>
          <Link className="button button-gold" to="/contact">Contact the Firm <ArrowRight size={17} /></Link>
        </Reveal>
      </section>
    </>
  )
}

function About() {
  const reduceMotion = useReducedMotion()
  return (
    <>
      <PageHero eyebrow="About the Firm" title="Professional judgement, with clarity and care." copy="Vistara Advisors is presented as a professional chartered accountancy firm, with an emphasis on informed analysis and responsible advice." />
      <section className="section about-overview-section">
        <div className="container profile-grid">
          <motion.div
            className="profile-aside"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <span>Established</span><strong>{firm.established}</strong>
          </motion.div>
          <motion.div
            className="profile-copy"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          >
            <h2>Built around dependable professional support.</h2>
            <p>Our practice structure is designed to give each engagement appropriate attention to scope, documentation and applicable regulatory context. The firm information below is editable and should be updated only after verification.</p>
            <p>Services, qualifications and credentials should be published in accordance with the Chartered Accountants Act, 1949 and the latest applicable ICAI Code of Ethics and website guidelines.</p>
          </motion.div>
        </div>
      </section>
      <section className="values-section section about-values-section">
        <div className="container">
          <SectionHeading eyebrow="Professional Principles" title="Principles that guide the practice." />
          <div className="values-grid">
            {[
              ['01', 'Integrity', 'Professional conduct, accuracy and transparent communication.'],
              ['02', 'Responsibility', 'Careful attention to the scope and obligations of each engagement.'],
              ['03', 'Confidentiality', 'Respect for sensitive business and personal information.'],
            ].map(([number, title, copy]) => (
              <motion.article
                key={title}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: reduceMotion ? 0 : Number(number) * 0.06, ease: 'easeOut' }}
              >
                <span>{number}</span><h3>{title}</h3><p>{copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
      <section className="section about-partner-section">
        <div className="container partner-grid">
          <motion.div
            className="partner-portrait"
            initial={reduceMotion ? false : { opacity: 0, x: -18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="portrait-placeholder"><span>CA</span></div>
          </motion.div>
          <motion.div
            className="partner-copy"
            initial={reduceMotion ? false : { opacity: 0, x: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          >
            <p className="eyebrow">Managing Partner</p><h2>{firm.founder}</h2>
            <p>[Verified designation, qualifications and professional experience]</p>
            <dl><div><dt>Qualification</dt><dd>[To be verified]</dd></div><div><dt>Office</dt><dd>{firm.city}, {firm.state}</dd></div></dl>
          </motion.div>
        </div>
      </section>
    </>
  )
}

function ServicesPage() {
  const [active, setActive] = useState(services[0].title)
  const selected = services.find((item) => item.title === active) || services[0]
  const reduceMotion = useReducedMotion()
  return (
    <>
      <PageHero eyebrow="Services" title="Professional support across critical financial matters." copy="Explore the firm’s areas of practice. Final service descriptions should reflect confirmed offerings and applicable professional restrictions." />
      <section className="section service-directory">
        <div className="container service-directory-grid">
          <aside className="service-sidebar" aria-label="Service categories">
            {services.map((service, index) => (
              <motion.button
                type="button"
                className={active === service.title ? 'active' : ''}
                key={service.title}
                onClick={() => setActive(service.title)}
                initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: reduceMotion ? 0 : index * 0.035, ease: 'easeOut' }}
                whileHover={reduceMotion ? undefined : { x: 3 }}
                whileTap={reduceMotion ? undefined : { scale: 0.99 }}
              >
                {service.title}<ArrowRight size={15} />
              </motion.button>
            ))}
          </aside>
          <motion.div
            className="service-detail"
            key={selected.title}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
          >
            <p className="eyebrow">Area of Practice</p>
            <h2>{selected.title}</h2>
            <p className="service-detail-intro">{selected.short}</p>
            <h3>Scope of work may include</h3>
            <div className="scope-grid">{selected.items.map((item) => <div key={item}><Check size={16} /><span>{item}</span></div>)}</div>
            <div className="context-note"><strong>Professional context</strong><p>Scope, applicability and regulatory requirements vary by engagement and must be confirmed based on the relevant facts and current law.</p></div>
            <Link className="button button-primary" to="/contact">Discuss an Enquiry <ArrowRight size={17} /></Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}

function Team() {
  const reduceMotion = useReducedMotion()
  return (
    <>
      <PageHero eyebrow="Our Team" title="Professional expertise, presented with transparency." copy="Team profiles should be published only after verification of qualifications, membership status and permitted professional particulars." />
      <section className="section">
        <Reveal className="container team-grid">
          <motion.article
            className="team-card"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          >
            <div className="team-photo"><span>CA</span></div>
            <p className="eyebrow">Managing Partner</p><h2>{firm.founder}</h2><p>[Verified qualifications]</p>
            <div className="team-meta"><span>Designation</span><strong>[Designation]</strong></div>
          </motion.article>
          <motion.div
            className="team-note"
            initial={reduceMotion ? false : { opacity: 0, x: 18 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
          >
            <p className="eyebrow">Team Information</p><h2>Profiles will appear here only when confirmed.</h2><p>Add partner and employee particulars in a verified structured data file, including photograph permissions and ICAI-compliant descriptions.</p><Link className="text-link" to="/contact">Enquire about the firm <ArrowRight size={16} /></Link>
          </motion.div>
        </Reveal>
      </section>
    </>
  )
}

function InsightsPreview() {
  const reduceMotion = useReducedMotion()
  return (
    <section className="insights-preview section">
      <Reveal className="container">
        <div className="heading-row"><SectionHeading eyebrow="Knowledge & Insights" title="Current perspectives on financial and regulatory matters." /><Link className="text-link" to="/insights">View knowledge centre <ArrowRight size={16} /></Link></div>
        <div className="article-grid">
          {articles.slice(0, 3).map((article, index) => (
            <MotionLink
              className="article-card"
              to="/insights"
              key={article.id}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: reduceMotion ? 0 : index * 0.07, ease: 'easeOut' }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
            >
              <div className="article-top"><span>{article.category}</span><CalendarDays size={16} /></div><h3>{article.title}</h3><p>{article.excerpt}</p><small>{article.date}</small>
            </MotionLink>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

function Insights() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const reduceMotion = useReducedMotion()
  const categories = ['All', ...Array.from(new Set(articles.map((article) => article.category)))]
  const filtered = useMemo(() => articles.filter((article) =>
    (category === 'All' || article.category === category) &&
    (article.title.toLowerCase().includes(query.toLowerCase()) || article.excerpt.toLowerCase().includes(query.toLowerCase()))
  ), [category, query])

  return (
    <>
      <PageHero eyebrow="Knowledge Centre" title="Professional insights and regulatory context." copy="Demonstration articles are clearly identified and should be replaced with verified, dated professional commentary before publication." />
      <section className="section insights-page">
        <Reveal className="container">
          <div className="insights-toolbar">
            <label className="search-box"><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search articles" aria-label="Search articles" /></label>
            <div className="filter-row" aria-label="Article categories">
              {categories.map((item) => <button type="button" className={category === item ? 'active' : ''} key={item} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
          </div>
          {filtered.length ? (
            <div className="article-grid full">
              {filtered.map((article, index) => (
                <motion.article
                  className="article-card"
                  key={article.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: reduceMotion ? 0 : index * 0.045, ease: 'easeOut' }}
                >
                  <div className="article-top"><span>{article.category}</span><CalendarDays size={16} /></div><h3>{article.title}</h3><p>{article.excerpt}</p><small>{article.date}</small>
                </motion.article>
              ))}
            </div>
          ) : <div className="empty-state"><Search size={28} /><h3>No matching articles</h3><p>Try another search or category.</p></div>}
        </Reveal>
      </section>
    </>
  )
}

function Careers() {
  const reduceMotion = useReducedMotion()
  return (
    <>
      <PageHero eyebrow="Careers & Articleship" title="Build experience through disciplined professional work." copy="Opportunities will be displayed only where vacancies or articleship positions are currently available." />
      <section className="section careers-grid-wrap">
        <Reveal className="container careers-grid">
          <div><p className="eyebrow">Careers</p><h2>Professional opportunities</h2><p>Vistara Advisors does not currently publish an unverified vacancy listing. When available, genuine positions will include role scope, eligibility and an official application process.</p></div>
          <motion.div
            className="career-card"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.08, ease: 'easeOut' }}
          >
            <BriefcaseBusiness size={28} /><h3>No vacancies currently listed</h3><p>For future opportunities, please contact the firm through its official email.</p><a className="text-link" href={`mailto:${firm.email}`}>Email the firm <ArrowRight size={16} /></a>
          </motion.div>
        </Reveal>
      </section>
    </>
  )
}

function Contact() {
  const [status, setStatus] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const nextErrors: Record<string, string> = {}
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim()
    const phone = String(form.get('phone') || '').trim()
    const subject = String(form.get('subject') || '').trim()
    const message = String(form.get('message') || '').trim()
    if (!name) nextErrors.name = 'Please enter your full name.'
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Please enter a valid email address.'
    if (phone && !/^[0-9+\-\s()]{7,20}$/.test(phone)) nextErrors.phone = 'Please enter a valid phone number.'
    if (!subject) nextErrors.subject = 'Please add a subject.'
    if (!message) nextErrors.message = 'Please describe your enquiry.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    const body = `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nNature: ${String(form.get('nature') || '')}\n\n${message}`
    setStatus('Your email application will open with the enquiry details prepared.')
    window.location.href = `mailto:${firm.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Start a professional conversation." copy="Contact the firm for general enquiries. Please do not send passwords, bank credentials, PAN details or confidential financial records through this form." />
      <section className="section contact-page">
        <Reveal className="container contact-grid">
          <aside className="contact-details">
            <p className="eyebrow">Office Information</p><h2>Vistara Advisors</h2>
            <div className="contact-list">
              <div><MapPin size={19} /><div><small>Address</small><p>{firm.address}<br />{firm.city}, {firm.state}</p></div></div>
              <div><Phone size={19} /><div><small>Phone</small><a href={`tel:${firm.phone}`}>{firm.phone}</a></div></div>
              <div><Mail size={19} /><div><small>Email</small><a href={`mailto:${firm.email}`}>{firm.email}</a></div></div>
              <div><CalendarDays size={19} /><div><small>Office Hours</small><p>{firm.hours}</p></div></div>
            </div>
            <a className="button button-secondary" href={firm.maps} target="_blank" rel="noreferrer">View Map <ArrowRight size={16} /></a>
          </aside>
          <form className="contact-form" onSubmit={submit} noValidate>
            <div className="form-grid">
              <label>Full Name *<input name="name" placeholder="Your full name" /><small className="error">{errors.name}</small></label>
              <label>Email Address *<input name="email" type="email" placeholder="name@example.com" /><small className="error">{errors.email}</small></label>
              <label>Phone Number<input name="phone" type="tel" placeholder="+91" /><small className="error">{errors.phone}</small></label>
              <label>Nature of Enquiry<select name="nature" defaultValue=""><option value="" disabled>Select a category</option><option>Audit & Assurance</option><option>Taxation</option><option>GST</option><option>Accounting</option><option>Corporate Compliance</option><option>General Enquiry</option></select></label>
              <label className="full">Subject *<input name="subject" placeholder="Brief subject" /><small className="error">{errors.subject}</small></label>
              <label className="full">Message *<textarea name="message" rows={5} placeholder="Please provide a general description of your enquiry" /><small className="error">{errors.message}</small></label>
            </div>
            <p className="privacy-note">This static form prepares an email in your email application. It does not submit or store information on a server.</p>
            {status && <p className="form-status" role="status">{status}</p>}
            <button className="button button-primary" type="submit">Prepare Email <ArrowRight size={17} /></button>
          </form>
        </Reveal>
      </section>
    </>
  )
}

function LegalPage({ kind }: { kind: 'Privacy' | 'Disclaimer' }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={`${kind} Statement`} copy="Publication draft for review by the firm." />
      <section className="section legal-page"><Reveal className="container legal-copy">
        {kind === 'Privacy' ? <>
          <h2>Privacy information</h2><p>This website is a static professional information website. The enquiry form prepares a message through the visitor’s email application and does not send or store form data on this website.</p><p>Do not submit confidential financial records or protected personal information through public web forms. The firm should replace this draft with a verified privacy notice before publication.</p>
        </> : <>
          <h2>General information</h2><p>Information on this website is provided for general professional context and is subject to change. It should not be treated as advice for a specific matter.</p><p>Professional advice depends on facts, applicable law and professional requirements. Users should consult qualified professionals for advice concerning their circumstances.</p>
        </>}
      </Reveal></section>
    </>
  )
}

function BackToTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return <button type="button" aria-label="Back to top" className={`back-to-top ${visible ? 'visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={18} /></button>
}

function AnimatedRoutes() {
  const location = useLocation()
  const reduceMotion = useReducedMotion()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        className="route-transition"
        key={location.pathname}
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
        transition={{ duration: 0.24, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/team" element={<Team />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<LegalPage kind="Privacy" />} />
          <Route path="/disclaimer" element={<LegalPage kind="Disclaimer" />} />
          <Route path="*" element={<PageHero eyebrow="404" title="Page not found." copy="The requested page is not available." />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Header />
      <main><AnimatedRoutes /></main>
      <Footer />
      <BackToTop />
    </BrowserRouter>
  )
}

export default App
