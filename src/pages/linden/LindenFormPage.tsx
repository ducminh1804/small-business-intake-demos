import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ClipboardPaste,
  Leaf,
} from 'lucide-react';
import {
  PRACTITIONERS,
  WELLNESS_STORAGE_KEY,
  WELLNESS_TIME_SLOTS,
  WELLNESS_TREATMENTS,
  createSampleWellnessBooking,
  type PractitionerName,
  type TreatmentId,
  type VisitType,
  type WellnessBookingSubmission,
  type WellnessTimeSlot,
} from '../../data/demos';
import {
  formatDisplayDate,
  getOffsetDateISO,
  readStorage,
  writeStorage,
} from '../../utils/storage';
import {
  formatPhoneInput,
  generateReferenceId,
  isValidEmail,
  isValidPhone,
} from '../../utils/validation';
import '../../styles/linden.css';

interface LindenFormState {
  treatmentId: TreatmentId;
  practitioner: PractitionerName;
  appointmentDate: string;
  timeSlot: WellnessTimeSlot;
  fullName: string;
  phone: string;
  email: string;
  visitType: VisitType;
  focusNotes: string;
}

type LindenFormErrors = Partial<Record<keyof LindenFormState, string>>;

export function LindenFormPage() {
  const navigate = useNavigate();

  const [existingRefId, setExistingRefId] = useState<string | null>(null);
  const [form, setForm] = useState<LindenFormState>(() => {
    const saved = readStorage<WellnessBookingSubmission>(WELLNESS_STORAGE_KEY);
    if (saved) {
      return {
        treatmentId: saved.treatmentId,
        practitioner: saved.practitioner,
        appointmentDate: saved.appointmentDate,
        timeSlot: saved.timeSlot,
        fullName: saved.fullName,
        phone: saved.phone,
        email: saved.email,
        visitType: saved.visitType,
        focusNotes: saved.focusNotes,
      };
    }
    return {
      treatmentId: 'deep-tissue',
      practitioner: 'Any available practitioner',
      appointmentDate: getOffsetDateISO(2),
      timeSlot: '14:30',
      fullName: '',
      phone: '',
      email: '',
      visitType: 'First-time guest',
      focusNotes: '',
    };
  });

  const [errors, setErrors] = useState<LindenFormErrors>({});
  const [hasSubmitAttempt, setHasSubmitAttempt] = useState(false);

  useEffect(() => {
    document.title = 'Book a Session — Linden Care Studio';
    const saved = readStorage<WellnessBookingSubmission>(WELLNESS_STORAGE_KEY);
    if (saved?.referenceId) {
      setExistingRefId(saved.referenceId);
    }
  }, []);

  const selectedTreatment =
    WELLNESS_TREATMENTS.find((t) => t.id === form.treatmentId) ?? WELLNESS_TREATMENTS[0];

  function updateField<K extends keyof LindenFormState>(field: K, value: LindenFormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validate(state: LindenFormState): LindenFormErrors {
    const nextErrors: LindenFormErrors = {};
    if (!state.appointmentDate) {
      nextErrors.appointmentDate = 'Choose a date for your visit.';
    }
    if (!state.fullName.trim()) {
      nextErrors.fullName = 'Enter the guest name for this booking.';
    }
    if (!isValidPhone(state.phone)) {
      nextErrors.phone = 'Enter a valid phone number for appointment reminders.';
    }
    if (!isValidEmail(state.email)) {
      nextErrors.email = 'Enter a valid email address for your visit pass.';
    }
    return nextErrors;
  }

  function handleFillSample() {
    const sample = createSampleWellnessBooking();
    setForm({
      treatmentId: sample.treatmentId,
      practitioner: sample.practitioner,
      appointmentDate: sample.appointmentDate,
      timeSlot: sample.timeSlot,
      fullName: sample.fullName,
      phone: sample.phone,
      email: sample.email,
      visitType: sample.visitType,
      focusNotes: sample.focusNotes,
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
      const target = document.getElementById(`lc-${firstKey}`);
      target?.focus();
      return;
    }

    const submission: WellnessBookingSubmission = {
      referenceId: existingRefId ?? generateReferenceId('LC'),
      submittedAt: new Date().toISOString(),
      treatmentId: form.treatmentId,
      practitioner: form.practitioner,
      appointmentDate: form.appointmentDate,
      timeSlot: form.timeSlot,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      visitType: form.visitType,
      focusNotes: form.focusNotes.trim(),
    };

    writeStorage(WELLNESS_STORAGE_KEY, submission);
    navigate('/wellness-booking/summary');
  }

  const errorCount = Object.keys(errors).length;

  return (
    <div className="theme-linden">
      <header className="lc-header">
        <div className="lc-shell lc-header__inner">
          <Link to="/" className="lc-back-link" aria-label="Back to all demos">
            <ArrowLeft size={15} aria-hidden="true" />
            <span className="lc-back-link__text">All demos</span>
          </Link>

          <span className="lc-brand">
            <Leaf size={17} aria-hidden="true" />
            <span>Linden Care</span>
          </span>

          <button type="button" className="lc-sample-btn" onClick={handleFillSample}>
            <ClipboardPaste size={14} aria-hidden="true" />
            <span>Fill sample</span>
          </button>
        </div>
      </header>

      <main className="lc-shell lc-main page-enter">
        <div className="lc-hero">
          <div className="lc-step-bar" aria-label="Booking step">
            <span>1. Choose visit</span>
            <span className="lc-step-bar__sep" aria-hidden="true">
              /
            </span>
            <span className="lc-step-bar__muted">2. Confirmation pass</span>
          </div>
          <h1 className="lc-title">Reserve a recovery session</h1>
          <p className="lc-subtitle">
            Choose a treatment, pick a time that suits you, and share your contact details. Your
            printable visit summary appears immediately on the next screen.
          </p>
        </div>

        <form className="lc-sheet" onSubmit={handleSubmit} noValidate>
          {hasSubmitAttempt && errorCount > 0 && (
            <div className="lc-error-banner" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              <span>
                Please review {errorCount} highlighted {errorCount === 1 ? 'field' : 'fields'}{' '}
                before continuing.
              </span>
            </div>
          )}

          {/* Section 1: Treatment selection */}
          <section className="lc-section" aria-labelledby="lc-sec-treatment">
            <h2 id="lc-sec-treatment" className="lc-section__title">
              Select treatment
            </h2>
            <p className="lc-section__hint">
              All sessions include 10 minutes of intake conversation and quiet rest afterward.
            </p>

            <div className="lc-treatment-list" role="group" aria-label="Treatment options">
              {WELLNESS_TREATMENTS.map((treatment) => (
                <button
                  key={treatment.id}
                  type="button"
                  className="lc-treatment-row"
                  aria-pressed={form.treatmentId === treatment.id}
                  onClick={() => updateField('treatmentId', treatment.id)}
                >
                  <span className="lc-treatment-row__info">
                    <span className="lc-treatment-row__name">{treatment.name}</span>
                    <span className="lc-treatment-row__desc">{treatment.description}</span>
                  </span>
                  <span className="lc-treatment-row__meta tabular-nums">
                    <span className="lc-treatment-row__dur">{treatment.duration}</span>
                    <span className="lc-treatment-row__price">{treatment.price}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Section 2: Practitioner & schedule */}
          <section className="lc-section" aria-labelledby="lc-sec-schedule">
            <h2 id="lc-sec-schedule" className="lc-section__title">
              Practitioner &amp; time
            </h2>
            <p className="lc-section__hint">
              Pick a preferred clinician or keep the earliest available specialist.
            </p>

            <div className="lc-pill-row" role="group" aria-label="Practitioner preference">
              {PRACTITIONERS.map((name) => (
                <button
                  key={name}
                  type="button"
                  className="lc-pill"
                  aria-pressed={form.practitioner === name}
                  onClick={() => updateField('practitioner', name)}
                >
                  {name}
                </button>
              ))}
            </div>

            <div className="lc-schedule-grid">
              <div className="lc-field">
                <label htmlFor="lc-appointmentDate" className="lc-label">
                  Preferred date
                </label>
                <input
                  id="lc-appointmentDate"
                  type="date"
                  min={getOffsetDateISO(0)}
                  className="lc-input tabular-nums"
                  value={form.appointmentDate}
                  aria-invalid={Boolean(errors.appointmentDate)}
                  aria-describedby={errors.appointmentDate ? 'lc-date-err' : undefined}
                  onChange={(e) => updateField('appointmentDate', e.target.value)}
                />
                {errors.appointmentDate && (
                  <span id="lc-date-err" className="lc-error">
                    <AlertCircle size={14} aria-hidden="true" />
                    {errors.appointmentDate}
                  </span>
                )}
              </div>

              <div className="lc-field">
                <span className="lc-label">Available times</span>
                <div className="lc-slot-grid" role="group" aria-label="Available appointment times">
                  {WELLNESS_TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className="lc-slot-btn tabular-nums"
                      aria-pressed={form.timeSlot === slot}
                      onClick={() => updateField('timeSlot', slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Guest info */}
          <section className="lc-section" aria-labelledby="lc-sec-guest">
            <h2 id="lc-sec-guest" className="lc-section__title">
              Guest details
            </h2>
            <p className="lc-section__hint">
              Used for your confirmation pass and any last-minute schedule updates.
            </p>

            <div className="lc-fields">
              <div className="lc-field">
                <label htmlFor="lc-fullName" className="lc-label">
                  Full name
                </label>
                <input
                  id="lc-fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Priya Subramanian"
                  className="lc-input"
                  value={form.fullName}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'lc-name-err' : undefined}
                  onChange={(e) => updateField('fullName', e.target.value)}
                />
                {errors.fullName && (
                  <span id="lc-name-err" className="lc-error">
                    <AlertCircle size={14} aria-hidden="true" />
                    {errors.fullName}
                  </span>
                )}
              </div>

              <div className="lc-field">
                <label htmlFor="lc-phone" className="lc-label">
                  Phone number
                </label>
                <input
                  id="lc-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="(206) 555-0148"
                  className="lc-input tabular-nums"
                  value={form.phone}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'lc-phone-err' : undefined}
                  onChange={(e) => updateField('phone', formatPhoneInput(e.target.value))}
                />
                {errors.phone && (
                  <span id="lc-phone-err" className="lc-error">
                    <AlertCircle size={14} aria-hidden="true" />
                    {errors.phone}
                  </span>
                )}
              </div>

              <div className="lc-field">
                <label htmlFor="lc-email" className="lc-label">
                  Email address
                </label>
                <input
                  id="lc-email"
                  type="email"
                  autoComplete="email"
                  placeholder="priya@example.com"
                  className="lc-input"
                  value={form.email}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'lc-email-err' : undefined}
                  onChange={(e) => updateField('email', e.target.value)}
                />
                {errors.email && (
                  <span id="lc-email-err" className="lc-error">
                    <AlertCircle size={14} aria-hidden="true" />
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="lc-field">
                <span className="lc-label">Visit type</span>
                <div className="lc-visit-toggle" role="group" aria-label="Visit type">
                  {(
                    [
                      { value: 'First-time guest', label: 'First visit' },
                      { value: 'Returning guest', label: 'Returning' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      className="lc-visit-btn"
                      aria-pressed={form.visitType === item.value}
                      onClick={() => updateField('visitType', item.value)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lc-field lc-field--full">
                <label htmlFor="lc-focusNotes" className="lc-label">
                  Focus areas or sensitivities (optional)
                </label>
                <textarea
                  id="lc-focusNotes"
                  className="lc-textarea"
                  placeholder="Mention tight areas, recent injuries, or preferred pressure level."
                  value={form.focusNotes}
                  onChange={(e) => updateField('focusNotes', e.target.value)}
                />
              </div>
            </div>
          </section>

          <div className="lc-footer-bar">
            <div className="lc-footer-bar__summary">
              <span className="lc-footer-bar__treatment">
                {selectedTreatment.name} ·{' '}
                <span className="tabular-nums">{selectedTreatment.price}</span>
              </span>
              <span className="lc-footer-bar__slot tabular-nums">
                {formatDisplayDate(form.appointmentDate)} at {form.timeSlot} ({selectedTreatment.duration})
              </span>
            </div>

            <button type="submit" className="lc-btn lc-btn--primary">
              <span>Review appointment</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
