import Link from "next/link";
import { CHECKLIST_DATA } from "@/data/checklist";

export default function LandingPage() {
  const { author, leadMagnet, challengeQuestions, sections, tiers, services } = CHECKLIST_DATA;
  const totalChecks = sections.reduce((sum, sec) => sum + sec.questions.length, 0);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand">
            <span className="brand-name">{author.name}</span>
            <span className="brand-role">{author.role}</span>
          </Link>
          <nav className="header-actions" aria-label="Primary navigation">
            <a href="#whats-covered" className="btn btn-ghost">
              What&apos;s Covered
            </a>
            <a href="#how-i-help" className="btn btn-ghost">
              Need Help?
            </a>
            <Link href="/assessment" className="btn btn-primary">
              Start Assessment <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <span className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Free {totalChecks}-Point Founder Self-Assessment
              </span>
              <h1 className="hero-title">{leadMagnet.title}</h1>
              <p className="hero-subtitle">{leadMagnet.subtitle}</p>
              <p className="hero-copy">
                Identify important backend issues to address before launching your application to
                real users — built specifically for founders shipping prototypes and frontends with
                tools like Lovable, v0, and AI-powered platforms.
              </p>

              <div className="hero-meta-box">
                <div className="meta-item">
                  <strong>Who It&apos;s For</strong>
                  <span>{leadMagnet.audience}</span>
                </div>
                <div className="meta-item">
                  <strong>What You Get</strong>
                  <span>{leadMagnet.promise}</span>
                </div>
              </div>

              <div className="hero-cta-row">
                <Link href="/assessment" className="btn btn-primary btn-lg">
                  Start the {totalChecks}-Point Assessment <span aria-hidden="true">→</span>
                </Link>
                <a href="#whats-covered" className="btn btn-secondary btn-lg">
                  Preview the {sections.length} Sections
                </a>
              </div>
              <p className="hero-note">
                Takes ~3 minutes · {totalChecks} Yes/No checks across {sections.length} core
                backend domains · Instant score &amp; gap report
              </p>
            </div>

            <aside className="preview-card" aria-label="Assessment overview preview">
              <div className="preview-card-top">
                <span className="preview-card-title">Assessment Blueprint</span>
                <span className="preview-badge">{totalChecks} CHECKS TOTAL</span>
              </div>
              <div className="preview-domain-list">
                {sections.map((sec, idx) => (
                  <Link
                    key={sec.id}
                    className="preview-domain-item"
                    href={`/assessment?section=${idx}`}
                  >
                    <span className="preview-domain-left">
                      <span className="preview-num">0{sec.number}</span>
                      <span className="preview-domain-name">{sec.title}</span>
                    </span>
                    <span className="preview-domain-count">
                      {sec.questions.length} checks →
                    </span>
                  </Link>
                ))}
              </div>
              <div className="preview-card-footer">
                <span>Jump straight into the interactive assessment</span>
                <Link href="/assessment" className="btn btn-primary btn-sm">
                  Begin →
                </Link>
              </div>
            </aside>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="mono-tag">Why This Checklist Matters</span>
              <h2>Working in a demo is not the same as ready for real users</h2>
              <p>
                Backend gaps rarely show up during a quick walkthrough — they surface when real
                customers sign up, pay, and use your product concurrently.
              </p>
            </div>

            <div className="intro-lead">
              <div>
                <p>
                  Building an application has become easier than ever. With tools like{" "}
                  <strong>Lovable, v0</strong> and other AI-powered development platforms, founders
                  can turn ideas into working interfaces and prototypes without having to write
                  every line of code themselves.
                </p>
              </div>
              <div>
                <p>
                  But having an application that looks good and works in a demo is not the same as
                  having a product that is ready for real users. These backend challenges directly
                  affect your <strong>customers, revenue, and business reputation</strong>.
                </p>
              </div>
            </div>

            <div className="challenge-grid">
              {challengeQuestions.map((item) => (
                <article key={item.label} className="challenge-card">
                  <span className="mono-tag">{item.label}</span>
                  <p>{item.question}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--white" id="whats-covered">
          <div className="container">
            <div className="section-header">
              <span className="mono-tag">
                {sections.length} Core Backend Areas · {totalChecks} Checks
              </span>
              <h2>What you&apos;ll evaluate in the assessment</h2>
              <p>
                Click any section below to jump straight into its checks, or start from Section 1
                and complete all {totalChecks} items step by step.
              </p>
            </div>

            <div className="domains-grid">
              {sections.map((sec, idx) => {
                const isLast = idx === sections.length - 1;
                const firstId = sec.questions[0].id;
                const lastId = sec.questions[sec.questions.length - 1].id;

                return (
                  <article
                    key={sec.id}
                    className={`domain-card${isLast ? " domain-card--wide" : ""}`}
                  >
                    <div>
                      <div className="domain-card-top">
                        <span className="domain-pill">SECTION {sec.number}</span>
                        <span className="domain-count">
                          Checks {firstId}–{lastId}
                        </span>
                      </div>
                      <h3>{sec.title}</h3>
                      <p>{sec.description}</p>
                      <ul className="domain-topics">
                        {sec.questions.map((q) => (
                          <li key={q.id}>
                            {q.id}. {q.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link className="domain-link" href={`/assessment?section=${idx}`}>
                      Review Section {sec.number} checks <span aria-hidden="true">→</span>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="mono-tag">Instant Score &amp; Diagnosis</span>
              <h2>What your results will show you</h2>
              <p>
                At the end of the {totalChecks}-point assessment, your checked items are tallied
                into a clear readiness tier along with every gap flagged for follow-up.
              </p>
            </div>

            <div className="tiers-grid">
              {tiers.map((tier) => (
                <article key={tier.range} className={`tier-card tier-card--${tier.tone}`}>
                  <span className="tier-range">{tier.range}</span>
                  <h3>{tier.title}</h3>
                  <p>{tier.summary}</p>
                </article>
              ))}
            </div>
            <p className="disclaimer-note">{leadMagnet.disclaimer}</p>
          </div>
        </section>

        <section className="section section--white" id="how-i-help">
          <div className="container author-layout">
            <div>
              <span className="mono-tag">What To Do Next</span>
              <h2 className="author-heading">
                Need help reviewing or building your application&apos;s backend?
              </h2>
              <p className="author-intro">
                If you discover gaps while going through this checklist, don&apos;t ignore them. I
                help startup founders and SaaS businesses turn prototypes into reliable production
                systems:
              </p>
              <ul className="services-list">
                {services.map((service) => (
                  <li key={service}>
                    <span className="check-badge" aria-hidden="true">
                      ✓
                    </span>
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="author-card">
              <span className="preview-badge">Checklist Author</span>
              <h3>{author.name}</h3>
              <p className="author-subtitle">{author.role}</p>
              <p>
                Ready to see how your app holds up? Take the {totalChecks}-point assessment first —
                then reach out if you want to discuss your product, identify what needs attention,
                and determine the right next steps.
              </p>
              <div className="author-links">
                <a
                  className="author-link-btn"
                  href={author.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Portfolio
                </a>
                <a
                  className="author-link-btn"
                  href={author.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>
                <a className="author-link-btn" href={author.email}>
                  Email: {author.emailDisplay}
                </a>
              </div>
              <Link href="/assessment" className="btn btn-primary btn-full">
                Launch the {totalChecks}-Point Assessment <span aria-hidden="true">→</span>
              </Link>
            </aside>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="cta-banner">
              <h2>Ready to test your backend readiness?</h2>
              <p>
                Complete {totalChecks} straightforward checks across Authentication, Database,
                Payments, API Reliability, and Launch Readiness — and get your score immediately.
              </p>
              <Link href="/assessment" className="btn btn-primary btn-lg">
                Go to the {totalChecks}-Point Assessment <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            <strong>{author.name}</strong> · {author.role}
          </span>
          <span>
            {leadMagnet.title} · {leadMagnet.subtitle}
          </span>
        </div>
      </footer>
    </>
  );
}
