import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Printer,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import {
  HOME_REPAIR_STORAGE_KEY,
  HOME_SERVICES,
  URGENCY_OPTIONS,
  createSampleHomeRepair,
  type HomeRepairSubmission,
} from '../../data/demos';
import { useCopyText } from '../../hooks/useCopyText';
import {
  formatDisplayDate,
  formatSubmittedTimestamp,
  readStorage,
  removeStorage,
  writeStorage,
} from '../../utils/storage';
import '../../styles/alder.css';

export function AlderSummaryPage() {
  const navigate = useNavigate();
  const { copied, copy } = useCopyText();
  const [submission, setSubmission] = useState<HomeRepairSubmission | null>(() =>
    readStorage<HomeRepairSubmission>(HOME_REPAIR_STORAGE_KEY)
  );

  useEffect(() => {
    document.title = 'Dispatch Summary — Alder & Wrench Home Repair';
  }, []);

  function handleLoadSample() {
    const sample = createSampleHomeRepair();
    writeStorage(HOME_REPAIR_STORAGE_KEY, sample);
    setSubmission(sample);
  }

  function handleStartFresh() {
    removeStorage(HOME_REPAIR_STORAGE_KEY);
    navigate('/home-repair');
  }

  const service = submission
    ? HOME_SERVICES.find((item) => item.id === submission.serviceId) ?? HOME_SERVICES[0]
    : null;
  const urgency = submission
    ? URGENCY_OPTIONS.find((item) => item.id === submission.urgency) ?? URGENCY_OPTIONS[1]
    : null;

  function buildCopyPayload(): string {
    if (!submission || !service || !urgency) return '';
    return [
      `Alder & Wrench — Service Dispatch Summary`,
      `Ticket ID: ${submission.referenceId}`,
      `Service: ${service.name} (${service.estimate})`,
      `Priority: ${urgency.label}`,
      `Preferred Visit: ${formatDisplayDate(submission.preferredDate)} · ${submission.timeWindow}`,
      `Contact: ${submission.fullName} | ${submission.phone} | ${submission.email}`,
      `Address: ${submission.address} (${submission.propertyType})`,
      `Notes: ${submission.issueNotes}`,
    ].join('\n');
  }

  return (
    <div className="theme-alder">
      <header className="aw-header no-print">
        <div className="aw-shell aw-header__inner">
          <div className="aw-header__left">
            <Link to="/" className="aw-back-link" aria-label="Back to all demos">
              <ArrowLeft size={15} aria-hidden="true" />
              <span className="aw-back-link__text">All demos</span>
            </Link>
            <span className="aw-brand">
              <span className="aw-brand__icon" aria-hidden="true">
                <Wrench size={15} strokeWidth={2.2} />
              </span>
              <span>Alder &amp; Wrench</span>
            </span>
          </div>

          <div className="aw-header__right">
            <div className="aw-stepper" aria-label="Progress">
              <span className="aw-step-pill aw-step-pill--done">1. Service details</span>
              <span aria-hidden="true">/</span>
              <span className="aw-step-pill aw-step-pill--active">2. Summary</span>
            </div>
          </div>
        </div>
      </header>

      <main className="aw-shell aw-main page-enter">
        {!submission || !service || !urgency ? (
          <section className="aw-empty" aria-labelledby="aw-empty-head">
            <h1 id="aw-empty-head" className="aw-empty__title">
              No service request on file yet
            </h1>
            <p className="aw-empty__text">
              Fill out the service intake form first, or load a realistic sample ticket to inspect
              how Page 2 displays submitted job details.
            </p>
            <div className="aw-empty__actions">
              <Link to="/home-repair" className="aw-btn aw-btn--primary">
                <span>Open request form</span>
              </Link>
              <button type="button" className="aw-btn aw-btn--secondary" onClick={handleLoadSample}>
                <span>Load sample ticket</span>
              </button>
            </div>
          </section>
        ) : (
          <div className="aw-ticket-wrap">
            <div className="aw-confirm-strip no-print" role="status">
              <span className="aw-confirm-strip__lead">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>Service request summary ready</span>
              </span>
              <span className="aw-confirm-strip__time tabular-nums">
                Recorded {formatSubmittedTimestamp(submission.submittedAt)}
              </span>
            </div>

            <article className="aw-ticket" aria-labelledby="aw-ticket-title">
              <div className="aw-ticket__head">
                <div>
                  <span className="aw-ticket__ref tabular-nums">
                    Dispatch Ticket · {submission.referenceId}
                  </span>
                  <h1 id="aw-ticket-title" className="aw-ticket__title">
                    {service.name}
                  </h1>
                </div>

                <span
                  className={`aw-ticket__badge ${
                    submission.urgency === 'same-day' ? 'aw-ticket__badge--urgent' : ''
                  }`}
                >
                  {urgency.label}
                </span>
              </div>

              <div className="aw-ticket__body">
                <div>
                  <h2 className="aw-ticket__group-title">Visit schedule &amp; estimate</h2>
                  <dl className="aw-dl">
                    <div className="aw-dl__item">
                      <dt>Preferred date</dt>
                      <dd className="tabular-nums">{formatDisplayDate(submission.preferredDate)}</dd>
                    </div>
                    <div className="aw-dl__item">
                      <dt>Arrival window</dt>
                      <dd className="tabular-nums">{submission.timeWindow}</dd>
                    </div>
                    <div className="aw-dl__item">
                      <dt>Estimated repair range</dt>
                      <dd className="tabular-nums">{service.estimate}</dd>
                    </div>
                    <div className="aw-dl__item">
                      <dt>Diagnostic callout</dt>
                      <dd className="tabular-nums">
                        {service.calloutFee}
                        {submission.urgency === 'same-day' ? ' + $35 priority' : ''}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <h2 className="aw-ticket__group-title">Contact &amp; property</h2>
                  <dl className="aw-dl">
                    <div className="aw-dl__item">
                      <dt>Homeowner / Contact</dt>
                      <dd>{submission.fullName}</dd>
                    </div>
                    <div className="aw-dl__item">
                      <dt>Mobile phone</dt>
                      <dd className="tabular-nums">{submission.phone}</dd>
                    </div>
                    <div className="aw-dl__item">
                      <dt>Email</dt>
                      <dd>{submission.email}</dd>
                    </div>
                    <div className="aw-dl__item">
                      <dt>Service address</dt>
                      <dd>
                        {submission.address} ({submission.propertyType})
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="aw-ticket__full">
                  <h2 className="aw-ticket__group-title">Issue notes for technician</h2>
                  <p className="aw-ticket__notes">{submission.issueNotes}</p>
                </div>
              </div>
            </article>

            <div className="aw-ticket__actions no-print">
              <Link to="/home-repair" className="aw-btn aw-btn--primary">
                <Edit3 size={16} aria-hidden="true" />
                <span>Edit details</span>
              </Link>

              <button
                type="button"
                className="aw-btn aw-btn--secondary"
                onClick={() => copy(buildCopyPayload())}
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span>{copied ? 'Copied summary' : 'Copy summary'}</span>
              </button>

              <button
                type="button"
                className="aw-btn aw-btn--secondary"
                onClick={() => window.print()}
              >
                <Printer size={16} aria-hidden="true" />
                <span>Print / PDF</span>
              </button>

              <button type="button" className="aw-btn aw-btn--ghost" onClick={handleStartFresh}>
                <RotateCcw size={16} aria-hidden="true" />
                <span>New request</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
