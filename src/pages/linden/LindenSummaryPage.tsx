import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Leaf,
  Printer,
  RotateCcw,
} from 'lucide-react';
import {
  WELLNESS_STORAGE_KEY,
  WELLNESS_TREATMENTS,
  createSampleWellnessBooking,
  type WellnessBookingSubmission,
} from '../../data/demos';
import { useCopyText } from '../../hooks/useCopyText';
import {
  formatDisplayDate,
  formatSubmittedTimestamp,
  readStorage,
  removeStorage,
  writeStorage,
} from '../../utils/storage';
import '../../styles/linden.css';

export function LindenSummaryPage() {
  const navigate = useNavigate();
  const { copied, copy } = useCopyText();
  const [booking, setBooking] = useState<WellnessBookingSubmission | null>(() =>
    readStorage<WellnessBookingSubmission>(WELLNESS_STORAGE_KEY)
  );

  useEffect(() => {
    document.title = 'Appointment Pass — Linden Care Studio';
  }, []);

  function handleLoadSample() {
    const sample = createSampleWellnessBooking();
    writeStorage(WELLNESS_STORAGE_KEY, sample);
    setBooking(sample);
  }

  function handleBookAnother() {
    removeStorage(WELLNESS_STORAGE_KEY);
    navigate('/wellness-booking');
  }

  const treatment = booking
    ? WELLNESS_TREATMENTS.find((t) => t.id === booking.treatmentId) ?? WELLNESS_TREATMENTS[0]
    : null;

  function buildCopyPayload(): string {
    if (!booking || !treatment) return '';
    return [
      `Linden Care Studio — Appointment Confirmation Pass`,
      `Code: ${booking.referenceId}`,
      `Treatment: ${treatment.name} (${treatment.duration}, ${treatment.price})`,
      `Date & Time: ${formatDisplayDate(booking.appointmentDate)} at ${booking.timeSlot}`,
      `Practitioner: ${booking.practitioner}`,
      `Guest: ${booking.fullName} (${booking.visitType})`,
      `Contact: ${booking.phone} | ${booking.email}`,
      booking.focusNotes ? `Focus Notes: ${booking.focusNotes}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join('\n');
  }

  return (
    <div className="theme-linden">
      <header className="lc-header no-print">
        <div className="lc-shell lc-header__inner">
          <Link to="/" className="lc-back-link" aria-label="Back to all demos">
            <ArrowLeft size={15} aria-hidden="true" />
            <span className="lc-back-link__text">All demos</span>
          </Link>

          <span className="lc-brand">
            <Leaf size={17} aria-hidden="true" />
            <span>Linden Care</span>
          </span>

          <span className="lc-step-bar lc-header__step" style={{ marginBottom: 0 }}>
            <span>2. Confirmation</span>
          </span>
        </div>
      </header>

      <main className="lc-shell lc-main page-enter">
        {!booking || !treatment ? (
          <section className="lc-empty" aria-labelledby="lc-empty-head">
            <h1 id="lc-empty-head" className="lc-empty__title">
              No appointment saved yet
            </h1>
            <p className="lc-empty__text">
              Choose a session on the booking page first, or load a sample guest pass to inspect the
              confirmation summary layout.
            </p>
            <div className="lc-empty__actions">
              <Link to="/wellness-booking" className="lc-btn lc-btn--primary">
                <span>Book a session</span>
              </Link>
              <button type="button" className="lc-btn lc-btn--secondary" onClick={handleLoadSample}>
                <span>Load sample pass</span>
              </button>
            </div>
          </section>
        ) : (
          <>
            <article className="lc-pass" aria-labelledby="lc-pass-title">
              <div className="lc-pass__banner">
                <div>
                  <span className="lc-pass__status">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span>Appointment summary ready</span>
                  </span>
                  <h1 id="lc-pass-title" className="lc-pass__title">
                    {treatment.name}
                  </h1>
                </div>

                <div className="lc-pass__code-box">
                  <span className="lc-pass__code-label">Booking code</span>
                  <span className="lc-pass__code-val tabular-nums">{booking.referenceId}</span>
                </div>
              </div>

              <div className="lc-pass__body">
                <div>
                  <h2 className="lc-pass__group-title">Session details</h2>
                  <dl className="lc-dl">
                    <div>
                      <dt>Date &amp; time</dt>
                      <dd className="tabular-nums">
                        {formatDisplayDate(booking.appointmentDate)} at {booking.timeSlot}
                      </dd>
                    </div>
                    <div>
                      <dt>Duration &amp; fee</dt>
                      <dd className="tabular-nums">
                        {treatment.duration} · {treatment.price} (paid at clinic)
                      </dd>
                    </div>
                    <div>
                      <dt>Practitioner</dt>
                      <dd>{booking.practitioner}</dd>
                    </div>
                    <div>
                      <dt>Recorded</dt>
                      <dd className="tabular-nums">
                        {formatSubmittedTimestamp(booking.submittedAt)}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <h2 className="lc-pass__group-title">Guest information</h2>
                  <dl className="lc-dl">
                    <div>
                      <dt>Guest name</dt>
                      <dd>{booking.fullName}</dd>
                    </div>
                    <div>
                      <dt>Visit type</dt>
                      <dd>{booking.visitType}</dd>
                    </div>
                    <div>
                      <dt>Phone</dt>
                      <dd className="tabular-nums">{booking.phone}</dd>
                    </div>
                    <div>
                      <dt>Email</dt>
                      <dd>{booking.email}</dd>
                    </div>
                  </dl>
                </div>

                {booking.focusNotes && (
                  <div className="lc-pass__full">
                    <h2 className="lc-pass__group-title">Notes for your practitioner</h2>
                    <p className="lc-prep-box">{booking.focusNotes}</p>
                  </div>
                )}

                <div className="lc-pass__full">
                  <div className="lc-prep-box">
                    <p className="lc-prep-box__title">Before your visit</p>
                    <ul className="lc-prep-list">
                      {booking.visitType === 'First-time guest' ? (
                        <li>
                          Arrive 10 minutes early so we can walk through your intake notes together.
                        </li>
                      ) : (
                        <li>Arrive 5 minutes before your scheduled slot to settle in.</li>
                      )}
                      <li>Wear comfortable, loose-fitting layers for easy movement assessment.</li>
                      <li>Reschedule or modify anytime up to 12 hours ahead at no charge.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </article>

            <div className="lc-pass__actions no-print">
              <Link to="/wellness-booking" className="lc-btn lc-btn--primary">
                <Edit3 size={16} aria-hidden="true" />
                <span>Modify booking</span>
              </Link>

              <button
                type="button"
                className="lc-btn lc-btn--secondary"
                onClick={() => copy(buildCopyPayload())}
              >
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span>{copied ? 'Copied details' : 'Copy details'}</span>
              </button>

              <button
                type="button"
                className="lc-btn lc-btn--secondary"
                onClick={() => window.print()}
              >
                <Printer size={16} aria-hidden="true" />
                <span>Print pass</span>
              </button>

              <button type="button" className="lc-btn lc-btn--ghost" onClick={handleBookAnother}>
                <RotateCcw size={16} aria-hidden="true" />
                <span>Book another</span>
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
