import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  ClipboardPaste,
} from 'lucide-react';
import {
  STUDIO_BRIEF_STORAGE_KEY,
  STUDIO_BUDGETS,
  STUDIO_SCOPES,
  STUDIO_TIMELINES,
  createSampleStudioBrief,
  type StudioBriefSubmission,
  type StudioBudget,
  type StudioScopeId,
  type StudioTimeline,
} from '../../data/demos';
import { readStorage, writeStorage } from '../../utils/storage';
import { generateReferenceId, isValidEmail } from '../../utils/validation';
import '../../styles/kestrel.css';

interface KestrelFormState {
  fullName: string;
  email: string;
  company: string;
  website: string;
  scopes: StudioScopeId[];
  budget: StudioBudget;
  timeline: StudioTimeline;
  projectGoals: string;
  referralSource: string;
}

type KestrelFormErrors = Partial<Record<keyof KestrelFormState, string>>;

export function KestrelFormPage() {
  const navigate = useNavigate();

  const [existingRefId, setExistingRefId] = useState<string | null>(null);
  const [form, setForm] = useState<KestrelFormState>(() => {
    const saved = readStorage<StudioBriefSubmission>(STUDIO_BRIEF_STORAGE_KEY);
    if (saved) {
      return {
        fullName: saved.fullName,
        email: saved.email,
        company: saved.company,
        website: saved.website,
        scopes: saved.scopes,
        budget: saved.budget,
        timeline: saved.timeline,
        projectGoals: saved.projectGoals,
        referralSource: saved.referralSource,
      };
    }
    return {
      fullName: '',
      email: '',
      company: '',
      website: '',
      scopes: ['marketing-site'],
      budget: '$5,000–$12,000',
      timeline: '1–2 months',
      projectGoals: '',
      referralSource: '',
    };
  });

  const [errors, setErrors] = useState<KestrelFormErrors>({});
  const [hasSubmitAttempt, setHasSubmitAttempt] = useState(false);

  useEffect(() => {
    document.title = 'Project Brief — Kestrel Brand Works';
    const saved = readStorage<StudioBriefSubmission>(STUDIO_BRIEF_STORAGE_KEY);
    if (saved?.referenceId) {
      setExistingRefId(saved.referenceId);
    }
  }, []);

  function updateField<K extends keyof KestrelFormState>(field: K, value: KestrelFormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function toggleScope(scopeId: StudioScopeId) {
    setForm((prev) => {
      const exists = prev.scopes.includes(scopeId);
      const nextScopes = exists
        ? prev.scopes.filter((id) => id !== scopeId)
        : [...prev.scopes, scopeId];
      return { ...prev, scopes: nextScopes };
    });
    if (errors.scopes) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.scopes;
        return next;
      });
    }
  }

  function validate(state: KestrelFormState): KestrelFormErrors {
    const nextErrors: KestrelFormErrors = {};
    if (!state.fullName.trim()) {
      nextErrors.fullName = 'Enter your name.';
    }
    if (!isValidEmail(state.email)) {
      nextErrors.email = 'Enter a valid work email address.';
    }
    if (!state.company.trim()) {
      nextErrors.company = 'Enter your business or organization name.';
    }
    if (state.scopes.length === 0) {
      nextErrors.scopes = 'Select at least one service area for this brief.';
    }
    if (!state.projectGoals.trim() || state.projectGoals.trim().length < 15) {
      nextErrors.projectGoals = 'Share at least a brief sentence (15+ characters) about your goals.';
    }
    return nextErrors;
  }

  function handleFillSample() {
    const sample = createSampleStudioBrief();
    setForm({
      fullName: sample.fullName,
      email: sample.email,
      company: sample.company,
      website: sample.website,
      scopes: sample.scopes,
      budget: sample.budget,
      timeline: sample.timeline,
      projectGoals: sample.projectGoals,
      referralSource: sample.referralSource,
    });
    setErrors({});
    setHasSubmitAttempt(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setHasSubmitAttempt(true);
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      const target = document.getElementById(`kb-${firstKey}`);
      target?.focus();
      return;
    }

    const submission: StudioBriefSubmission = {
      referenceId: existingRefId ?? generateReferenceId('KB-2026'),
      submittedAt: new Date().toISOString(),
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      website: form.website.trim(),
      scopes: form.scopes,
      budget: form.budget,
      timeline: form.timeline,
      projectGoals: form.projectGoals.trim(),
      referralSource: form.referralSource.trim(),
    };

    writeStorage(STUDIO_BRIEF_STORAGE_KEY, submission);
    navigate('/studio-brief/summary');
  }

  const contactReady = Boolean(form.fullName.trim() && isValidEmail(form.email) && form.company.trim());
  const scopeReady = form.scopes.length > 0;
  const goalsReady = form.projectGoals.trim().length >= 15;
  const errorCount = Object.keys(errors).length;

  return (
    <div className="theme-kestrel">
      <header className="kb-header">
        <div className="kb-shell kb-header__inner">
          <div className="kb-header__left">
            <Link to="/" className="kb-back-link" aria-label="Back to all demos">
              <ArrowLeft size={15} aria-hidden="true" />
              <span className="kb-back-link__text">All demos</span>
            </Link>
            <span className="kb-brand">
              <span className="kb-brand__dot" aria-hidden="true" />
              <span>
                Kestrel<span className="kb-brand__ext"> Brand Works</span>
              </span>
            </span>
          </div>

          <div className="kb-header__right">
            <span className="kb-step-tag">Page 1 of 2 · Project Brief</span>
            <button type="button" className="kb-sample-btn" onClick={handleFillSample}>
              <ClipboardPaste size={14} aria-hidden="true" />
              <span>Fill sample</span>
            </button>
          </div>
        </div>
      </header>

      <main className="kb-shell kb-main page-enter">
        <div className="kb-layout">
          <aside className="kb-rail" aria-label="Brief completion checklist">
            <p className="kb-rail__label">Brief sections</p>
            <ol className="kb-rail__list">
              <li className={`kb-rail__item ${contactReady ? 'kb-rail__item--ready' : ''}`}>
                <span>Contact details</span>
                {contactReady && <Check size={14} className="kb-rail__check" aria-hidden="true" />}
              </li>
              <li className={`kb-rail__item ${scopeReady ? 'kb-rail__item--ready' : ''}`}>
                <span>Scope of work</span>
                {scopeReady && <Check size={14} className="kb-rail__check" aria-hidden="true" />}
              </li>
              <li className="kb-rail__item kb-rail__item--ready">
                <span>Budget &amp; timeline</span>
                <Check size={14} className="kb-rail__check" aria-hidden="true" />
              </li>
              <li className={`kb-rail__item ${goalsReady ? 'kb-rail__item--ready' : ''}`}>
                <span>Project goals</span>
                {goalsReady && <Check size={14} className="kb-rail__check" aria-hidden="true" />}
              </li>
            </ol>
          </aside>

          <div className="kb-content">
            <h1 className="kb-title">Start a project inquiry</h1>
            <p className="kb-lead">
              Outline your business, deliverables, and target timeline. We assemble everything into
              a clean project dossier on the next page for quick review or internal sharing.
            </p>

            {hasSubmitAttempt && errorCount > 0 && (
              <div className="kb-error-banner" role="alert">
                <AlertCircle size={18} aria-hidden="true" />
                <span>
                  Complete {errorCount} required {errorCount === 1 ? 'item' : 'items'} below before
                  generating your brief summary.
                </span>
              </div>
            )}

            <form className="kb-form" onSubmit={handleSubmit} noValidate>
              {/* Block 1: Contact */}
              <section className="kb-block" aria-labelledby="kb-sec-contact">
                <h2 id="kb-sec-contact" className="kb-block__title">
                  Contact information
                </h2>
                <p className="kb-block__hint">Who should we follow up with regarding this scope?</p>

                <div className="kb-fields">
                  <div className="kb-field">
                    <label htmlFor="kb-fullName" className="kb-label">
                      Your name
                    </label>
                    <input
                      id="kb-fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Devon Okafor"
                      className="kb-input"
                      value={form.fullName}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'kb-name-err' : undefined}
                      onChange={(e) => updateField('fullName', e.target.value)}
                    />
                    {errors.fullName && (
                      <span id="kb-name-err" className="kb-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.fullName}
                      </span>
                    )}
                  </div>

                  <div className="kb-field">
                    <label htmlFor="kb-email" className="kb-label">
                      Work email
                    </label>
                    <input
                      id="kb-email"
                      type="email"
                      autoComplete="email"
                      placeholder="devon@company.com"
                      className="kb-input"
                      value={form.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'kb-email-err' : undefined}
                      onChange={(e) => updateField('email', e.target.value)}
                    />
                    {errors.email && (
                      <span id="kb-email-err" className="kb-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="kb-field">
                    <label htmlFor="kb-company" className="kb-label">
                      Business / organization
                    </label>
                    <input
                      id="kb-company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Harbor Roast Coffee"
                      className="kb-input"
                      value={form.company}
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? 'kb-company-err' : undefined}
                      onChange={(e) => updateField('company', e.target.value)}
                    />
                    {errors.company && (
                      <span id="kb-company-err" className="kb-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.company}
                      </span>
                    )}
                  </div>

                  <div className="kb-field">
                    <div className="kb-label-row">
                      <label htmlFor="kb-website" className="kb-label">
                        Current website
                      </label>
                      <span className="kb-optional">Optional</span>
                    </div>
                    <input
                      id="kb-website"
                      type="text"
                      inputMode="url"
                      placeholder="harborroast.example"
                      className="kb-input"
                      value={form.website}
                      onChange={(e) => updateField('website', e.target.value)}
                    />
                  </div>
                </div>
              </section>

              {/* Block 2: Multi-select Scope */}
              <section className="kb-block" aria-labelledby="kb-sec-scope">
                <h2 id="kb-sec-scope" className="kb-block__title">
                  Scope of work
                </h2>
                <p className="kb-block__hint">Select one or more services you need help with.</p>

                <div
                  id="kb-scopes"
                  tabIndex={-1}
                  className="kb-scope-list"
                  role="group"
                  aria-label="Project services"
                >
                  {STUDIO_SCOPES.map((scope) => {
                    const selected = form.scopes.includes(scope.id);
                    return (
                      <button
                        key={scope.id}
                        type="button"
                        className="kb-scope-btn"
                        aria-pressed={selected}
                        onClick={() => toggleScope(scope.id)}
                      >
                        <span>
                          <span className="kb-scope-btn__label">{scope.label}</span>
                          <span className="kb-scope-btn__hint">{scope.hint}</span>
                        </span>
                        <span className="kb-scope-btn__box" aria-hidden="true">
                          {selected && <Check size={14} strokeWidth={3} />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {errors.scopes && (
                  <p className="kb-error" style={{ marginTop: '0.6rem' }}>
                    <AlertCircle size={14} aria-hidden="true" />
                    {errors.scopes}
                  </p>
                )}
              </section>

              {/* Block 3: Budget & Timeline */}
              <section className="kb-block" aria-labelledby="kb-sec-parameters">
                <h2 id="kb-sec-parameters" className="kb-block__title">
                  Budget &amp; timeline
                </h2>
                <p className="kb-block__hint">
                  Approximate ranges help us tailor a realistic roadmap right away.
                </p>

                <div className="kb-fields">
                  <div className="kb-field kb-field--full">
                    <span className="kb-label">Estimated investment</span>
                    <div className="kb-option-grid" role="group" aria-label="Estimated investment">
                      {STUDIO_BUDGETS.map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          className="kb-option-pill tabular-nums"
                          aria-pressed={form.budget === tier}
                          onClick={() => updateField('budget', tier)}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="kb-field kb-field--full">
                    <span className="kb-label">Target launch window</span>
                    <div className="kb-option-grid" role="group" aria-label="Target launch window">
                      {STUDIO_TIMELINES.map((windowItem) => (
                        <button
                          key={windowItem}
                          type="button"
                          className="kb-option-pill"
                          aria-pressed={form.timeline === windowItem}
                          onClick={() => updateField('timeline', windowItem)}
                        >
                          {windowItem}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Block 4: Goals */}
              <section className="kb-block" aria-labelledby="kb-sec-goals">
                <h2 id="kb-sec-goals" className="kb-block__title">
                  Project goals
                </h2>
                <p className="kb-block__hint">
                  What does success look like once this launches?
                </p>

                <div className="kb-fields">
                  <div className="kb-field kb-field--full">
                    <div className="kb-label-row">
                      <label htmlFor="kb-projectGoals" className="kb-label">
                        Summary of goals &amp; context
                      </label>
                      <span className="kb-optional tabular-nums">
                        {form.projectGoals.trim().length} chars
                      </span>
                    </div>
                    <textarea
                      id="kb-projectGoals"
                      className="kb-textarea"
                      placeholder="Share your main objective, audience, or any upcoming deadline we should keep in mind."
                      value={form.projectGoals}
                      aria-invalid={Boolean(errors.projectGoals)}
                      aria-describedby={errors.projectGoals ? 'kb-goals-err' : undefined}
                      onChange={(e) => updateField('projectGoals', e.target.value)}
                    />
                    {errors.projectGoals && (
                      <span id="kb-goals-err" className="kb-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.projectGoals}
                      </span>
                    )}
                  </div>

                  <div className="kb-field kb-field--full">
                    <div className="kb-label-row">
                      <label htmlFor="kb-referralSource" className="kb-label">
                        How did you hear about us?
                      </label>
                      <span className="kb-optional">Optional</span>
                    </div>
                    <input
                      id="kb-referralSource"
                      type="text"
                      placeholder="Referral, search, portfolio showcase…"
                      className="kb-input"
                      value={form.referralSource}
                      onChange={(e) => updateField('referralSource', e.target.value)}
                    />
                  </div>
                </div>
              </section>

              <div className="kb-submit-bar">
                <span className="kb-submit-meta tabular-nums">
                  {form.scopes.length}{' '}
                  {form.scopes.length === 1 ? 'deliverable' : 'deliverables'} · {form.budget}
                </span>

                <button type="submit" className="kb-btn kb-btn--primary">
                  <span>Generate summary</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
