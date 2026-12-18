import { useState } from 'react'
import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function FeatureCard({ card, index }) {
  return (
    <article className="feature-card">
      <span className="card-number" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className="card-mark" aria-hidden="true">
        <span />
      </div>
      <h3>{card.title}</h3>
      <p>{card.description}</p>
    </article>
  )
}

function FeatureSection({ section, className = '' }) {
  return (
    <section className={`feature-section ${className}`} id={section.id}>
      <div className="page-width">
        <SectionHeading
          eyebrow={section.eyebrow}
          title={section.title}
          description={section.description}
        />
        <div className={`feature-grid feature-grid-${section.cards.length}`}>
          {section.cards.map((card, index) => (
            <FeatureCard card={card} index={index} key={card.title} />
          ))}
        </div>
      </div>
    </section>
  )
}

function HeroVisual() {
  return (
    <div className="hero-visual" role="img" aria-label={content.hero.visualLabel}>
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="visual-core">
        <div className="core-shield" aria-hidden="true">
          <svg viewBox="0 0 48 48" fill="none">
            <path
              d="M24 5.5 39 11v11.2c0 9.1-6.2 16.4-15 20.3-8.8-3.9-15-11.2-15-20.3V11l15-5.5Z"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="m17.5 23.8 4.2 4.2 8.8-9"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      <div className="visual-step step-one">
        <span className="step-dot" />
        <span>{content.hero.visualSteps[0]}</span>
      </div>
      <div className="visual-step step-two">
        <span className="step-dot" />
        <span>{content.hero.visualSteps[1]}</span>
      </div>
      <div className="visual-step step-three">
        <span className="step-dot" />
        <span>{content.hero.visualSteps[2]}</span>
      </div>
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState('light')

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    setTheme(nextTheme)
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner page-width">
          <a className="brand" href="#hero">
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span>{content.brand}</span>
          </a>
          <div className="header-actions">
            <nav aria-label={content.navigationLabel}>
              {content.navigation.map((item) => (
                <a href={item.href} key={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
            <button
              aria-label={
                theme === 'dark'
                  ? content.theme.switchToLight
                  : content.theme.switchToDark
              }
              aria-pressed={theme === 'dark'}
              className="theme-toggle"
              onClick={toggleTheme}
              title={
                theme === 'dark'
                  ? content.theme.switchToLight
                  : content.theme.switchToDark
              }
              type="button"
            >
              {theme === 'dark' ? (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M20.2 15.4A8.6 8.6 0 0 1 8.6 3.8 8.7 8.7 0 1 0 20.2 15.4Z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero-section" id={content.hero.id}>
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <p className="eyebrow">{content.hero.eyebrow}</p>
              <h1>{content.hero.title}</h1>
              <p className="hero-description">{content.hero.description}</p>
              <a className="text-link" href="#waitlist">
                <span>{content.waitlist.heroCta}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
            <HeroVisual />
          </div>
          <div className="hero-bottom page-width" aria-hidden="true">
            <span />
          </div>
        </section>

        <FeatureSection section={content.challenge} className="challenge-section" />
        <FeatureSection section={content.process} className="process-section" />
        <section className="faq-section" id={content.faq.id}>
          <div className="page-width">
            <SectionHeading eyebrow={content.faq.eyebrow} title={content.faq.title} />
            <div className="faq-list">
              {content.faq.questions.map((item, index) => (
                <details className="faq-item" key={item.question}>
                  <summary>
                    <span className="faq-number">
                      Q{String(index + 1).padStart(2, '0')}
                    </span>
                    <span>{item.question}</span>
                    <span className="faq-toggle" aria-hidden="true" />
                  </summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <FeatureSection section={content.guidance} className="guidance-section" />

        <Waitlist />
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-width">
          <a className="brand footer-brand" href="#hero">
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span>{content.footer.copyright}</span>
          </a>
          <p>{content.footer.note}</p>
        </div>
      </footer>
    </>
  )
}

export default App
