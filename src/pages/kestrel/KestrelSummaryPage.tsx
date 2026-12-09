import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Copy,
  Edit3,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  STUDIO_BRIEF_STORAGE_KEY,
  STUDIO_SCOPES,
  createSampleStudioBrief,
  type StudioBriefSubmission,
} from '../../data/demos';
import { useCopyText } from '../../hooks/useCopyText';
import {
  formatSubmittedTimestamp,
  readStorage,
  removeStorage,
  writeStorage,
} from '../../utils/storage';
import '../../styles/kestrel.css';

export function KestrelSummaryPage() {
  const navigate = useNavigate();
  const { copied, copy } = useCopyText();
  const [brief, setBrief] = useState<StudioBriefSubmission | null>(() =>
    readStorage<StudioBriefSubmission>(STUDIO_BRIEF_STORAGE_KEY)
  );

  useEffect(() => {
    document.title = 'Project Dossier — Kestrel Brand Works';
  }, []);

  function handleLoadSample() {
    const sample = createSampleStudioBrief();
    writeStorage(STUDIO_BRIEF_STORAGE_KEY, sample);
    setBrief(sample);
  }

  function handleStartOver() {
    removeStorage(STUDIO_BRIEF_STORAGE_KEY);
    navigate('/studio-brief');
  }

  const scopeLabels = brief
    ? brief.scopes.map(
        (id) => STUDIO_SCOPES.find((option) => option.id === id)?.label ?? id
      )
    : [];

  function buildMarkdownPayload(): string {
    if (!brief) return '';
    return [
      `# Project Inquiry Brief — ${brief.company}`,
      `- **Reference ID:** ${brief.referenceId}`,
      `- **Submitted:** ${formatSubmittedTimestamp(brief.submittedAt)}`,
      `- **Contact:** ${brief.fullName} (${brief.email})`,
      brief.website ? `- **Website:** ${brief.website}` : null,
      `- **Scope:** ${scopeLabels.join(', ')}`,
      `- **Budget:** ${brief.budget}`,
      `- **Timeline:** ${brief.timeline}`,
      brief.referralSource ? `- **Referral:** ${brief.referralSource}` : null,
      '',
      `## Project Goals`,
      brief.projectGoals,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');
  }

  return (
    <div className="theme-kestrel">
      <header className="kb-header no-print">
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
            <span className="kb-step-tag">Page 2 of 2 · Brief Summary</span>
          </div>
        </div>
      </header>

      <main className="kb-shell kb-main page-enter">
        {!brief ? (
          <section className="kb-empty" aria-labelledby="kb-empty-head">
            <h1 id="kb-empty-head" className="kb-empty__title">
              No project brief saved yet
            </h1>
            <p className="kb-empty__text">
              Complete the inquiry form on Page 1, or load a sample client dossier to see how
              submitted project scopes render on Page 2.
            </p>
            <div className="kb-empty__actions">
              <Link to="/studio-brief" className="kb-btn kb-btn--primary">
                <span>Open brief form</span>
              </Link>
              <button type="button" className="kb-btn kb-btn--secondary" onClick={handleLoadSample}>
                <span>Load sample brief</span>
              </button>
            </div>
          </section>
        ) : (
          <div className="kb-dossier-wrap">
            <article className="kb-dossier" aria-labelledby="kb-dossier-title">
              <div className="kb-dossier__head">
                <div className="kb-dossier__meta-row tabular-nums">
                  <span>BRIEF · {brief.referenceId}</span>
                  <span>{formatSubmittedTimestamp(brief.submittedAt)}</span>
                </div>
                <h1 id="kb-dossier-title" className="kb-dossier__title">
                  {brief.company}
                </h1>
                <p className="kb-dossier__client">
                  Prepared for {brief.fullName} · {brief.email}
                </p>
              </div>

              <div className="kb-dossier__metrics">
                <div className="kb-metric">
                  <div className="kb-metric__label">Estimated investment</div>
                  <div className="kb-metric__value tabular-nums">{brief.budget}</div>
                </div>
                <div className="kb-metric">
                  <div className="kb-metric__label">Target launch window</div>
                  <div className="kb-metric__value">{brief.timeline}</div>
                </div>
              </div>

              <div className="kb-dossier__body">
                <section aria-labelledby="kb-sum-scope">
                  <h2 id="kb-sum-scope" className="kb-dossier__section-title">
                    Selected deliverables
                  </h2>
                  <div className="kb-chip-list">
                    {scopeLabels.map((label) => (
                      <span key={label} className="kb-chip">
                        <Check size={14} aria-hidden="true" />
                        <span>{label}</span>
                      </span>
                    ))}
                  </div>
                </section>

                <section aria-labelledby="kb-sum-client">
                  <h2 id="kb-sum-client" className="kb-dossier__section-title">
                    Client details
                  </h2>
                  <dl className="kb-dl">
                    <div>
                      <dt>Primary contact</dt>
                      <dd>{brief.fullName}</dd>
                    </div>
                    <div>
                      <dt>Work email</dt>
                      <dd>{brief.email}</dd>
                    </div>
                    <div>
                      <dt>Website</dt>
                      <dd>{brief.website || 'Not provided'}</dd>
                    </div>
                    <div>
                      <dt>Referral source</dt>
                      <dd>{brief.referralSource || 'Not specified'}</dd>
                    </div>
                  </dl>
                </section>

                <section aria-labelledby="kb-sum-goals">
                  <h2 id="kb-sum-goals" className="kb-dossier__section-title">
                    Project goals &amp; context
                  </h2>
                  <p className="kb-goals-box">{brief.projectGoals}</p>
                </section>
              </div>
            </article>

            <div className="kb-dossier__actions no-print">
              <Link to="/studio-brief" className="kb-btn kb-btn--primary">
                <Edit3 size={16} aria-hidden="true" />
                <span>Edit brief</span>
              </Link>

              <button
                type="button"
                className="kb-btn kb-btn--secondary"
                onClick={() => copy(buildMarkdownPayload())}
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span>{copied ? 'Copied markdown' : 'Copy markdown'}</span>
              </button>

              <button
                type="button"
                className="kb-btn kb-btn--secondary"
                onClick={() => window.print()}
              >
                <Printer size={16} aria-hidden="true" />
                <span>Print / PDF</span>
              </button>

              <button type="button" className="kb-btn kb-btn--ghost" onClick={handleStartOver}>
                <RotateCcw size={16} aria-hidden="true" />
                <span>Start over</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
