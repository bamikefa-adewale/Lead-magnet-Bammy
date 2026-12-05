"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { CHECKLIST_DATA, ChecklistQuestion, ChecklistSection, getTierForScore } from "@/data/checklist";

type AnswerValue = "yes" | "no" | "unsure";
type AnswersMap = Record<number, AnswerValue>;

const STORAGE_KEY = "backend_readiness_answers_v1";

export default function AssessmentClient() {
  const searchParams = useSearchParams();
  const { author, leadMagnet, sections, services } = CHECKLIST_DATA;
  const totalChecks = useMemo(
    () => sections.reduce((sum, sec) => sum + sec.questions.length, 0),
    [sections]
  );

  const initialSectionParam = Number.parseInt(searchParams.get("section") ?? "", 10);
  const initialSection =
    Number.isInteger(initialSectionParam) &&
    initialSectionParam >= 0 &&
    initialSectionParam < sections.length
      ? initialSectionParam
      : 0;

  const [answers, setAnswers] = useState<AnswersMap>({});
  const [mode, setMode] = useState<"step" | "all">(
    searchParams.get("mode") === "all" ? "all" : "step"
  );
  const [currentSection, setCurrentSection] = useState<number>(initialSection);
  const [view, setView] = useState<"checks" | "results">("checks");
  const [copyLabel, setCopyLabel] = useState("Copy Results Summary");
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setAnswers(JSON.parse(raw) as AnswersMap);
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      // Ignore storage quota errors
    }
  }, [answers, hydrated]);

  const stats = useMemo(() => {
    let answered = 0;
    let ready = 0;
    let gaps = 0;

    sections.forEach((sec) => {
      sec.questions.forEach((q) => {
        const val = answers[q.id];
        if (val) {
          answered += 1;
          if (val === "yes") ready += 1;
          else gaps += 1;
        }
      });
    });

    return { answered, ready, gaps };
  }, [answers, sections]);

  const flaggedItems = useMemo(() => {
    const items: Array<{ sec: ChecklistSection; q: ChecklistQuestion; statusLabel: string }> = [];
    sections.forEach((sec) => {
      sec.questions.forEach((q) => {
        const ans = answers[q.id];
        if (ans !== "yes") {
          const statusLabel =
            ans === "no" ? "Not Yet" : ans === "unsure" ? "Not Sure" : "Unanswered";
          items.push({ sec, q, statusLabel });
        }
      });
    });
    return items;
  }, [answers, sections]);

  const tier = getTierForScore(stats.ready);
  const progressPct = Math.round((stats.answered / totalChecks) * 100);

  function handleAnswer(questionId: number, value: AnswerValue) {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  }

  function handleReset() {
    setAnswers({});
    setCurrentSection(0);
    setView("checks");
    setMailtoHref(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function scrollTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function buildSummaryText() {
    const lines = [
      `IS YOUR APP READY FOR REAL USERS? — RESULTS`,
      `Score: ${stats.ready} / ${totalChecks} (${tier.title})`,
      ``,
      `Section Breakdown:`,
      ...sections.map((sec) => {
        const secYes = sec.questions.filter((q) => answers[q.id] === "yes").length;
        return `- Section ${sec.number} (${sec.title}): ${secYes}/${sec.questions.length}`;
      }),
      ``,
    ];

    if (flaggedItems.length > 0) {
      lines.push(`Items Needing Attention (${flaggedItems.length}):`);
      flaggedItems.forEach(({ sec, q, statusLabel }) => {
        lines.push(`- [Check ${q.id} - ${statusLabel}] ${q.title}: ${q.prompt} (${sec.shortTitle})`);
      });
    } else {
      lines.push(`All ${totalChecks} checklist items were marked Ready (Yes).`);
    }

    return lines.join("\n");
  }

  async function handleCopySummary() {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopyLabel("Copied Summary ✓");
      setTimeout(() => setCopyLabel("Copy Results Summary"), 2200);
    } catch {
      setCopyLabel("Copy unavailable");
    }
  }

  function handleLeadSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const stack = String(formData.get("stack") ?? "");
    const notes = String(formData.get("notes") ?? "");

    const subject = encodeURIComponent(
      `Backend Readiness Review Request (${stats.ready}/${totalChecks}) — ${name}`
    );
    const body = encodeURIComponent(
      `Hi ${author.name},\n\nI just completed the ${totalChecks}-Point Backend Readiness Assessment.\n\n` +
        `Name: ${name}\nEmail: ${email}\nBuilt with: ${stack}\nNotes: ${notes || "N/A"}\n\n` +
        buildSummaryText()
    );
    setMailtoHref(`${author.email}?subject=${subject}&body=${body}`);
  }

  function renderSectionCard(sec: ChecklistSection, idx: number, showStepNav: boolean) {
    const isFirst = idx === 0;
    const isLast = idx === sections.length - 1;

    return (
      <section key={sec.id} className="quiz-section-card" id={`section-${sec.number}`}>
        <div className="quiz-section-header">
          <span className="eyebrow">
            Section {sec.number} of {sections.length}
          </span>
          <h2>{sec.title}</h2>
          <p>{sec.description}</p>
        </div>

        <div className="question-list">
          {sec.questions.map((q) => {
            const current = answers[q.id];
            const stateClass = current ? ` is-${current}` : "";
            const numStr = String(q.id).padStart(2, "0");

            return (
              <article key={q.id} className={`question-item${stateClass}`}>
                <div className="question-top">
                  <span className="question-number">
                    CHECK {numStr} OF {totalChecks}
                  </span>
                  <h3 className="question-title">
                    {q.id}. {q.title}
                  </h3>
                  <p className="question-prompt">{q.prompt}</p>
                </div>

                <div className="answer-group" role="group" aria-label={`Check ${q.id} answer`}>
                  <button
                    type="button"
                    className="answer-btn answer-btn--yes"
                    aria-pressed={current === "yes"}
                    onClick={() => handleAnswer(q.id, "yes")}
                  >
                    Yes — Ready
                  </button>
                  <button
                    type="button"
                    className="answer-btn answer-btn--no"
                    aria-pressed={current === "no"}
                    onClick={() => handleAnswer(q.id, "no")}
                  >
                    No — Not Yet
                  </button>
                  <button
                    type="button"
                    className="answer-btn answer-btn--unsure"
                    aria-pressed={current === "unsure"}
                    onClick={() => handleAnswer(q.id, "unsure")}
                  >
                    Not Sure
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {showStepNav && (
          <div className="quiz-nav-footer">
            <button
              type="button"
              className="btn btn-secondary"
              disabled={isFirst}
              onClick={() => {
                setCurrentSection((prev) => Math.max(0, prev - 1));
                scrollTop();
              }}
            >
              ← Previous Section
            </button>
            {isLast ? (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setView("results");
                  scrollTop();
                }}
              >
                Calculate My Readiness Score →
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setCurrentSection((prev) => Math.min(sections.length - 1, prev + 1));
                  scrollTop();
                }}
              >
                Next: {sections[idx + 1].shortTitle} →
              </button>
            )}
          </div>
        )}
      </section>
    );
  }

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand">
            <span className="brand-name">{author.name}</span>
            <span className="brand-role">{totalChecks}-Point Backend Readiness Assessment</span>
          </Link>
          <div className="header-actions">
            <Link href="/" className="btn btn-secondary btn-sm">
              ← Back to Overview
            </Link>
            <button type="button" onClick={handleReset} className="btn btn-ghost btn-sm">
              Reset Answers
            </button>
          </div>
        </div>
      </header>

      <main className="quiz-shell">
        <div className="container container--narrow">
          <section
            className="quiz-progress-bar-wrap"
            aria-label="Assessment progress and navigation"
          >
            <div className="quiz-progress-top">
              <div className="quiz-stats">
                <span className="quiz-stat-pill">
                  {stats.answered} / {totalChecks} answered
                </span>
                <span className="quiz-stat-pill quiz-stat-pill--ready">{stats.ready} Ready</span>
                <span className="quiz-stat-pill quiz-stat-pill--gap">{stats.gaps} Gaps</span>
              </div>

              <div className="mode-toggle" role="group" aria-label="Assessment display mode">
                <button
                  type="button"
                  className={`mode-btn${mode === "step" ? " is-active" : ""}`}
                  onClick={() => {
                    setMode("step");
                    setView("checks");
                  }}
                >
                  Section by Section
                </button>
                <button
                  type="button"
                  className={`mode-btn${mode === "all" ? " is-active" : ""}`}
                  onClick={() => {
                    setMode("all");
                    setView("checks");
                  }}
                >
                  All {totalChecks} Checks
                </button>
              </div>
            </div>

            <div className="progress-track" aria-hidden="true">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>

            <div className="section-tabs" role="tablist" aria-label="Checklist sections">
              {sections.map((sec, idx) => {
                const secAnswered = sec.questions.filter((q) => Boolean(answers[q.id])).length;
                const isComplete = secAnswered === sec.questions.length;
                const isActive =
                  view === "checks" && mode === "step" && currentSection === idx;

                return (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`section-tab${isActive ? " is-active" : ""}${
                      isComplete ? " is-complete" : ""
                    }`}
                    onClick={() => {
                      setView("checks");
                      if (mode === "step") {
                        setCurrentSection(idx);
                        scrollTop();
                      } else {
                        setTimeout(() => {
                          document
                            .getElementById(`section-${sec.number}`)
                            ?.scrollIntoView({ behavior: "smooth" });
                        }, 0);
                      }
                    }}
                  >
                    <span>
                      {sec.number}. {sec.shortTitle}
                    </span>
                    <span className="tab-count">
                      {secAnswered}/{sec.questions.length}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                role="tab"
                aria-selected={view === "results"}
                className={`section-tab${view === "results" ? " is-active" : ""}`}
                onClick={() => {
                  setView("results");
                  scrollTop();
                }}
              >
                <span>Results &amp; Score</span>
              </button>
            </div>
          </section>

          {view === "checks" ? (
            mode === "step" ? (
              renderSectionCard(sections[currentSection], currentSection, true)
            ) : (
              <>
                {sections.map((sec, idx) => renderSectionCard(sec, idx, false))}
                <div className="quiz-section-card quiz-finish-card">
                  <div>
                    <h2>Finished reviewing all {totalChecks} checks?</h2>
                    <p>See your readiness tier, section breakdown, and flagged gaps.</p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-lg"
                    onClick={() => {
                      setView("results");
                      scrollTop();
                    }}
                  >
                    Calculate My Readiness Score →
                  </button>
                </div>
              </>
            )
          ) : (
            <section aria-live="polite">
              <div className="results-card">
                <div className="results-hero">
                  <div className={`score-dial score-dial--${tier.tone}`}>
                    <div className="score-value">{stats.ready}</div>
                    <div className="score-total">OUT OF {totalChecks} CHECKS</div>
                  </div>
                  <div className="results-summary">
                    <span className="quiz-stat-pill">{tier.range}</span>
                    <h2>{tier.title}</h2>
                    <p>{tier.summary}</p>
                    {stats.answered < totalChecks && (
                      <p className="unanswered-warning">
                        Note: You have answered {stats.answered} of {totalChecks} checks. Unanswered
                        items count as 0 checks until marked Ready.
                      </p>
                    )}
                  </div>
                </div>

                <div className="breakdown-grid">
                  {sections.map((sec) => {
                    const secYes = sec.questions.filter((q) => answers[q.id] === "yes").length;
                    const pct = Math.round((secYes / sec.questions.length) * 100);
                    return (
                      <div key={sec.id} className="breakdown-item">
                        <div className="breakdown-item-title">
                          {sec.number}. {sec.shortTitle}
                        </div>
                        <div className="breakdown-item-score">
                          {secYes} / {sec.questions.length}
                        </div>
                        <div className="breakdown-bar">
                          <div className="breakdown-bar-fill" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="gaps-box">
                  <h3>Priority Areas to Review ({flaggedItems.length})</h3>
                  <p className="gaps-box-sub">
                    Every check marked &quot;No&quot;, &quot;Not Sure&quot;, or left unanswered is
                    listed below so you can address it before launch.
                  </p>
                  {flaggedItems.length > 0 ? (
                    <ul className="gap-list">
                      {flaggedItems.map(({ sec, q, statusLabel }) => (
                        <li key={q.id} className="gap-item">
                          <div>
                            <strong>
                              {q.id}. {q.title}{" "}
                              <span className="gap-item-section">({sec.shortTitle})</span>
                            </strong>
                            <span className="gap-prompt">{q.prompt}</span>
                          </div>
                          <span className="gap-status">{statusLabel}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ margin: 0, color: "var(--success)", fontWeight: 600 }}>
                      All {totalChecks} checks were marked Ready. Continue testing critical user
                      flows before launch!
                    </p>
                  )}
                </div>

                <div className="results-actions">
                  <button type="button" className="btn btn-primary" onClick={handleCopySummary}>
                    {copyLabel}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => window.print()}
                  >
                    Print / Save as PDF
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => {
                      setView("checks");
                      scrollTop();
                    }}
                  >
                    ← Edit My Answers
                  </button>
                </div>

                <p className="disclaimer-note">{leadMagnet.disclaimer}</p>
              </div>

              <div className="lead-card">
                <div className="lead-grid">
                  <div>
                    <span className="preview-badge">What To Do Next</span>
                    <h3>Need help reviewing your application&apos;s backend?</h3>
                    <p>
                      Let&apos;s discuss your product, identify what needs attention, and determine
                      the right next steps before real users arrive.
                    </p>
                    <ul className="lead-services">
                      {services.map((service) => (
                        <li key={service}>{service}</li>
                      ))}
                    </ul>
                    <div className="author-links" style={{ marginTop: 20, marginBottom: 0 }}>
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
                  </div>

                  <div>
                    <form className="lead-form" onSubmit={handleLeadSubmit}>
                      <div className="lead-form-title">
                        Request a Backend Review with {author.name}
                      </div>
                      <div className="form-field">
                        <label htmlFor="lead-name">Your Name</label>
                        <input
                          id="lead-name"
                          name="name"
                          type="text"
                          required
                          placeholder="e.g. Alex Morgan"
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="lead-email">Work or Founder Email</label>
                        <input
                          id="lead-email"
                          name="email"
                          type="email"
                          required
                          placeholder="alex@yourstartup.com"
                        />
                      </div>
                      <div className="form-field">
                        <label htmlFor="lead-stack">How was your app built?</label>
                        <select id="lead-stack" name="stack" defaultValue="Lovable">
                          <option value="Lovable">Lovable</option>
                          <option value="v0">v0</option>
                          <option value="Bolt / Replit / Cursor">Bolt / Replit / Cursor</option>
                          <option value="Custom Frontend / SaaS">Custom Frontend / SaaS</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                      <div className="form-field">
                        <label htmlFor="lead-notes">
                          What are you preparing to launch? (optional)
                        </label>
                        <textarea
                          id="lead-notes"
                          name="notes"
                          rows={3}
                          placeholder="Share a brief note about your product or biggest backend concern..."
                        />
                      </div>
                      <button type="submit" className="btn btn-primary">
                        Prepare Backend Review Email ({stats.ready}/{totalChecks} Score) →
                      </button>
                      {mailtoHref && (
                        <div className="lead-confirmation">
                          <strong>Your review summary is ready!</strong>
                          <br />
                          Score attached:{" "}
                          <strong>
                            {stats.ready}/{totalChecks} ({tier.title})
                          </strong>
                          .<br />
                          <a href={mailtoHref} className="lead-mailto-link">
                            Open pre-filled email to {author.name} →
                          </a>
                        </div>
                      )}
                    </form>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      <footer className="site-footer">
        <div className="container container--narrow footer-inner">
          <span>
            <strong>{author.name}</strong> · {author.role}
          </span>
          <span>{leadMagnet.title}</span>
        </div>
      </footer>
    </>
  );
}
