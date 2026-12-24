import { lazy, StrictMode, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { SocialIcon } from './SocialIcon'
import { aisocText, content, EMAIL, projects, SOCIALS, type FilterId, type Lang, type Project } from './content'
import './styles.css'

type Theme = 'dark' | 'light'

// Orden de las secciones en la página y en el menú
const sectionIds = ['perfil', 'proyectos', 'experiencia', 'stack', 'aisoc', 'certificaciones', 'formacion', 'documentos', 'contacto'] as const
// En escritorio solo aparecen en el menú ☰: perfil y certificación se ven al hacer scroll y contacto tiene su botón
const menuOnly: readonly string[] = ['perfil', 'certificaciones', 'contacto']
const filters: FilterId[] = ['todos', 'redes', 'sistemas', 'seguridad']
const base = import.meta.env.BASE_URL

const sectionNumber = (id: (typeof sectionIds)[number]) => String(sectionIds.indexOf(id) + 2).padStart(2, '0')

const AiSoc = lazy(() => import('./AiSoc').then((module) => ({ default: module.AiSoc })))

function SectionTitle({ lines }: { lines: string[] }) {
  return (
    <h2>
      {lines[0]}
      <br />
      <em>{lines[1]}</em>
    </h2>
  )
}

function ProjectImage({ project, lang }: { project: Project; lang: Lang }) {
  const { file, alt } = project.image
  const src = `${base}proyectos/${file}`
  const isScreenshot = file.endsWith('.webp')
  const labels = content[lang].projectsSection

  return (
    <figure className="project-figure">
      <img
        src={isScreenshot ? src.replace('.webp', '-1280.webp') : src}
        srcSet={isScreenshot ? `${src.replace('.webp', '-640.webp')} 640w, ${src.replace('.webp', '-1280.webp')} 1280w` : undefined}
        sizes={isScreenshot ? '(max-width: 980px) 88vw, 430px' : undefined}
        width={640}
        height={400}
        loading="lazy"
        decoding="async"
        alt={alt[lang]}
      />
      <figcaption>{isScreenshot ? labels.screenshot : labels.diagram}</figcaption>
    </figure>
  )
}

// La demo se descarga solo cuando el usuario se acerca a ella
function AiSocDemo({ lang }: { lang: Lang }) {
  const [near, setNear] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: '800px 0px' })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="aisoc-slot" ref={ref}>
      {near && (
        <Suspense>
          <AiSoc lang={lang} />
        </Suspense>
      )}
    </div>
  )
}

export function App({ lang }: { lang: Lang }) {
  const [filter, setFilter] = useState<FilterId>('todos')
  // El tema guardado lo aplica el script de index.html antes de pintar; aquí solo se lee
  const [theme, setTheme] = useState<Theme>('dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [copied, setCopied] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  const t = content[lang]

  useEffect(() => {
    if (document.documentElement.dataset.theme === 'light') setTheme('light')
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', next === 'dark' ? '#08101d' : '#edf4f2')
    localStorage.setItem('portfolio-theme', next)
    setTheme(next)
  }

  // Resalta en la navegación la sección visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  // Animación de entrada al hacer scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )

    document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButton.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const visibleProjects = useMemo(
    () => (filter === 'todos' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  )

  const cv = t.documents.items[0]
  const otherLangUrl = `${lang === 'es' ? `${base}en/` : base}${activeSection ? `#${activeSection}` : ''}`
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(t.contact.subject)}`
  const socialLinks = SOCIALS.filter((s) => s.id !== 'email')

  return (
    <div className="app-shell">
      <a className="skip-link" href="#contenido">
        {t.ui.skip}
      </a>

      <header className="topbar">
        <a className="brand" href="#inicio" aria-label={t.ui.home}>
          <span className="brand-mark" aria-hidden="true">/</span>
          <span>DAVID</span>
        </a>

        <nav id="main-nav" className={`nav-links${menuOpen ? ' open' : ''}`} aria-label={t.ui.mainNav}>
          {sectionIds.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={[activeSection === id && 'active', menuOnly.includes(id) && 'menu-only'].filter(Boolean).join(' ') || undefined}
              aria-current={activeSection === id ? 'true' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-index">{sectionNumber(id)}</span>
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="topbar-actions">
          <a className="lang-toggle" href={otherLangUrl} hrefLang={lang === 'es' ? 'en' : 'es'} aria-label={`${t.ui.languageShort} · ${t.ui.language}`}>
            {t.ui.languageShort}
          </a>
          <button
            type="button"
            className="theme-toggle"
            aria-label={t.ui.theme}
            aria-pressed={theme === 'light'}
            onClick={toggleTheme}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
          <a className="header-cta" href="#contacto" onClick={() => setMenuOpen(false)}>
            <span className="pulse" aria-hidden="true" /> {t.ui.contact}
          </a>
          <button
            type="button"
            ref={menuButton}
            className={`menu-toggle${menuOpen ? ' open' : ''}`}
            aria-label={menuOpen ? t.ui.closeMenu : t.ui.openMenu}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="contenido" tabIndex={-1}>
        <section className="hero" id="inicio">
          <div className="hero-copy reveal is-visible">
            <p className="eyebrow"><span>01</span> / {t.hero.eyebrow}</p>
            <h1>
              {t.hero.title[0]}
              <br />
              <em>{t.hero.title[1]}</em>
            </h1>
            <p className="hero-text">{t.hero.text}</p>

            <div className="hero-actions">
              <a className="button button-primary" href="#proyectos">
                {t.hero.projects} <span aria-hidden="true">↗</span>
              </a>
              <a className="button button-ghost" href={`${base}${cv.file}`} download={cv.file}>
                {t.hero.cv} <span aria-hidden="true">↓</span>
              </a>
              <a className="hero-contact" href="#contacto">{t.ui.contact}</a>
            </div>
          </div>

          <div className="hero-console">
            <div className="console-head" aria-hidden="true">
              <span>david.conf</span>
              <span className="live"><i /> online</span>
            </div>
            <dl className="console-body">
              {t.hero.console.map(([command, value]) => (
                <div key={command}>
                  <dt><b className="cyan" aria-hidden="true">$</b> {command}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <p className="console-prompt" aria-hidden="true"><b className="cyan">$</b> <span className="cursor" /></p>
          </div>

          <div className="scroll-note" aria-hidden="true"><span className="scroll-line" /> {t.ui.scroll}</div>
        </section>

        <section className="profile section-grid" id="perfil">
          <div className="section-label profile-side">
            <span>{sectionNumber('perfil')}</span>
            <span>{t.profile.label}</span>
            <img
              className="profile-avatar"
              src={`${base}avatar-320.webp`}
              srcSet={`${base}avatar-320.webp 300w, ${base}avatar.webp 600w`}
              sizes="(max-width: 980px) 210px, 260px"
              width={300}
              height={402}
              loading="lazy"
              decoding="async"
              alt={t.ui.avatarAlt}
            />
          </div>

          <div className="profile-content reveal">
            <div>
              <p className="kicker">{t.profile.kicker}</p>
              <SectionTitle lines={t.profile.title} />
            </div>

            <div className="profile-copy">
              {t.profile.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="stats">
              {t.profile.stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="projects section-grid" id="proyectos">
          <div className="section-label"><span>{sectionNumber('proyectos')}</span><span>{t.projectsSection.label}</span></div>

          <div className="projects-content reveal">
            <div className="section-heading">
              <div>
                <p className="kicker">{t.projectsSection.kicker}</p>
                <SectionTitle lines={t.projectsSection.title} />
              </div>

              <div className="filters" role="group" aria-label={t.ui.filter}>
                {filters.map((category) => (
                  <button
                    type="button"
                    aria-pressed={filter === category}
                    className={filter === category ? 'active' : ''}
                    onClick={() => setFilter(category)}
                    key={category}
                  >
                    {t.projectsSection.filters[category]}
                    <span className="filter-count">
                      {category === 'todos' ? projects.length : projects.filter((p) => p.category === category).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="project-list">
              {visibleProjects.map((project) => (
                <article className="project-card" key={project.title} data-category={project.category}>
                  <ProjectImage project={project} lang={lang} />

                  <div className="project-top">
                    <span className="project-category">{t.projectsSection.filters[project.category]}</span>
                    <span className={`project-status ${project.live ? 'is-live' : 'is-wip'}`}>
                      <i aria-hidden="true" /> {project.live ? t.projectsSection.live : t.projectsSection.wip}
                    </span>
                  </div>

                  <h3>{project.title}</h3>
                  <p className="project-lead">{project.description[lang]}</p>

                  <dl className="project-case">
                    <div>
                      <dt>{t.projectsSection.problem}</dt>
                      <dd>{project.problem[lang]}</dd>
                    </div>
                    <div>
                      <dt>{project.live ? t.projectsSection.result : t.projectsSection.next}</dt>
                      <dd>{project.result[lang]}</dd>
                    </div>
                  </dl>

                  <details className="project-details">
                    <summary>
                      {t.projectsSection.details}
                      <span className="sr-only">: {project.title}</span>
                    </summary>
                    <p>{project.role[lang]}</p>
                    <ul>
                      {project.decisions[lang].map((decision) => (
                        <li key={decision}>{decision}</li>
                      ))}
                    </ul>
                  </details>

                  <div className="project-footer">
                    <div className="project-stack">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    {(project.link || project.demo || project.repo) && (
                      <div className="project-links">
                        {project.demo && (
                          <a className="project-link" href={project.demo} target="_blank" rel="noreferrer">
                            {t.ui.viewDemo} <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {project.repo && (
                          <a className="project-link" href={project.repo} target="_blank" rel="noreferrer">
                            {t.ui.viewCode} <span aria-hidden="true">↗</span>
                          </a>
                        )}
                        {project.link && (
                          <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                            {t.ui.viewDocs} <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="experience section-grid" id="experiencia">
          <div className="section-label"><span>{sectionNumber('experiencia')}</span><span>{t.experience.label}</span></div>

          <div className="experience-content reveal">
            <p className="kicker">{t.experience.kicker}</p>
            <SectionTitle lines={t.experience.title} />

            <ol className="timeline">
              {t.experience.items.map((job) => (
                <li className="timeline-item" key={job.company}>
                  <div className="timeline-head">
                    <span className="timeline-period">{job.period}</span>
                    <h3>{job.role}</h3>
                    <span className="timeline-company">{job.company}</span>
                  </div>
                  <ul>
                    {job.tasks.map((task) => (
                      <li key={task}>{task}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="stack section-grid" id="stack">
          <div className="section-label"><span>{sectionNumber('stack')}</span><span>{t.stack.label}</span></div>

          <div className="stack-content reveal">
            <p className="kicker">{t.stack.kicker}</p>
            <SectionTitle lines={t.stack.title} />

            <div className="skill-groups">
              {t.stack.groups.map((group) => (
                <div className="skill-group" key={group.title}>
                  <h3 className="skill-group-title"><span>~/</span>{group.title}</h3>
                  <p className="skill-group-summary">{group.summary}</p>
                  <ul className="skill-cloud">
                    {group.items.map((skill, index) => (
                      <li className={index === 0 ? 'highlight' : ''} key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="aisoc-section section-grid" id="aisoc">
          <div className="section-label"><span>{sectionNumber('aisoc')}</span><span>{aisocText[lang].label}</span></div>

          <div className="aisoc-content reveal">
            <p className="kicker">{aisocText[lang].kicker}</p>
            <SectionTitle lines={aisocText[lang].title} />
            <p className="aisoc-intro">{aisocText[lang].intro}</p>
            <p className="aisoc-disclaimer"><span aria-hidden="true">ⓘ</span> {aisocText[lang].disclaimer}</p>
            <AiSocDemo lang={lang} />
          </div>
        </section>

        <section className="certification section-grid" id="certificaciones">
          <div className="section-label"><span>{sectionNumber('certificaciones')}</span><span>{t.certification.label}</span></div>

          <div className="certification-content reveal">
            <p className="kicker">{t.certification.kicker}</p>
            <SectionTitle lines={t.certification.title} />

            <article className="cert-card">
              <div className="cert-head">
                <div className="cert-badge" aria-hidden="true">
                  <span>CCNA</span>
                </div>
                <div className="cert-title">
                  <h3>{t.certification.name}</h3>
                  <p>{t.certification.fullName}</p>
                  <p className="cert-exam">{t.certification.exam}</p>
                </div>
                <span className="cert-status">
                  <i aria-hidden="true" /> {t.certification.status}
                </span>
              </div>

              <p className="cert-description">{t.certification.description}</p>

              <ul className="cert-topics">
                {t.certification.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>

              <h4 className="cert-resources-title"><span>~/</span>{t.certification.resourcesTitle}</h4>
              <div className="cert-resources">
                {t.certification.resources.map((resource) => (
                  <div className="cert-resource" key={resource.name}>
                    <strong>{resource.name}</strong>
                    <p>{resource.description}</p>
                    <small>{resource.meta}</small>
                    <div className="cert-resource-links">
                      <a href={resource.demo} target="_blank" rel="noreferrer">
                        {t.ui.viewDemo} <span aria-hidden="true">↗</span>
                      </a>
                      <a href={resource.repo} target="_blank" rel="noreferrer">
                        {t.ui.viewCode} <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </section>

        <section className="education section-grid" id="formacion">
          <div className="section-label"><span>{sectionNumber('formacion')}</span><span>{t.education.label}</span></div>

          <div className="education-content reveal">
            <p className="kicker">{t.education.kicker}</p>
            <SectionTitle lines={t.education.title} />

            <div className="education-list">
              {t.education.items.map((item) => (
                <div className="education-row" key={item.badge}>
                  <span>{item.period}</span>
                  <strong>{item.title}</strong>
                  <span className="education-badge">{item.badge}</span>
                </div>
              ))}
            </div>

            <div className="education-extra">
              <div className="info-panel">
                <h3><span>~/</span>{t.education.extraTitle}</h3>
                <ul>
                  {t.education.extra.map((course) => (
                    <li key={course}>{course}</li>
                  ))}
                </ul>
              </div>

              <div className="info-panel">
                <h3><span>~/</span>{t.education.languagesTitle}</h3>
                <ul className="language-list">
                  {t.education.languages.map((language) => (
                    <li key={language.name}>
                      <span>{language.name}</span>
                      <b>{language.level}</b>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="documents section-grid" id="documentos">
          <div className="section-label"><span>{sectionNumber('documentos')}</span><span>{t.documents.label}</span></div>

          <div className="documents-content reveal">
            <p className="kicker">{t.documents.kicker}</p>
            <SectionTitle lines={t.documents.title} />

            <div className="document-list">
              {t.documents.items.map((doc) => (
                <a key={doc.file} className="document-card" href={`${base}${doc.file}`} download={doc.file}>
                  <span className="document-icon" aria-hidden="true">PDF</span>
                  <span className="document-info">
                    <strong>{doc.title}</strong>
                    <span>{doc.description}</span>
                    <small>{doc.meta}</small>
                  </span>
                  <span className="document-action">{t.ui.download} <b aria-hidden="true">↓</b></span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section-grid" id="contacto">
          <div className="section-label"><span>{sectionNumber('contacto')}</span><span>{t.contact.label}</span></div>

          <div className="contact-content reveal">
            <p className="kicker">{t.contact.kicker}</p>
            <SectionTitle lines={t.contact.title} />

            <p className="contact-text">{t.contact.text}</p>

            <div className="contact-email-row">
              <a className="button button-primary contact-email" href={mailto}>
                {t.contact.write} <span aria-hidden="true">↗</span>
              </a>
              <button type="button" className="copy-button" onClick={copyEmail}>
                {EMAIL} <span aria-hidden="true">·</span> <b>{copied ? t.ui.copied : t.ui.copy}</b>
              </button>
              <span className="sr-only" role="status">{copied ? t.ui.copiedStatus : ''}</span>
            </div>

            <div className="contact-links">
              {socialLinks.map((link) => (
                <a key={link.label} className="contact-link" href={link.href} target="_blank" rel="noreferrer">
                  <SocialIcon id={link.id} size={16} /> {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>

            <p className="contact-location">{t.contact.location}</p>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-meta">
          <span>© David Zabala</span>
        </div>
        <a href="#inicio" className="back-top">{t.ui.backTop}</a>
      </footer>
    </div>
  )
}

// Este archivo también se ejecuta en Node al compilar (scripts/prerender.mjs), donde no hay document
if (typeof document !== 'undefined') {
  const root = document.getElementById('root')!
  const lang: Lang = window.location.pathname.startsWith(`${base}en`) ? 'en' : 'es'
  const app = (
    <StrictMode>
      <App lang={lang} />
    </StrictMode>
  )

  // En producción el HTML ya viene escrito; en desarrollo #root está vacío
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
