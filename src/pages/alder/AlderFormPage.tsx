import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ClipboardPaste,
  Droplets,
  Hammer,
  Thermometer,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  HOME_REPAIR_STORAGE_KEY,
  HOME_SERVICES,
  PROPERTY_TYPES,
  TIME_WINDOWS,
  URGENCY_OPTIONS,
  createSampleHomeRepair,
  type HomeRepairSubmission,
  type HomeServiceId,
  type PropertyType,
  type TimeWindow,
  type UrgencyLevel,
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
import '../../styles/alder.css';

interface AlderFormState {
  serviceId: HomeServiceId;
  urgency: UrgencyLevel;
  preferredDate: string;
  timeWindow: TimeWindow;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  propertyType: PropertyType;
  issueNotes: string;
}

type AlderFormErrors = Partial<Record<keyof AlderFormState, string>>;

function getServiceIcon(id: HomeServiceId) {
  switch (id) {
    case 'plumbing':
      return <Droplets size={18} aria-hidden="true" />;
    case 'electrical':
      return <Zap size={18} aria-hidden="true" />;
    case 'hvac':
      return <Thermometer size={18} aria-hidden="true" />;
    case 'carpentry':
      return <Hammer size={18} aria-hidden="true" />;
  }
}

export function AlderFormPage() {
  const navigate = useNavigate();

  const [existingRefId, setExistingRefId] = useState<string | null>(null);
  const [form, setForm] = useState<AlderFormState>(() => {
    const saved = readStorage<HomeRepairSubmission>(HOME_REPAIR_STORAGE_KEY);
    if (saved) {
      return {
        serviceId: saved.serviceId,
        urgency: saved.urgency,
        preferredDate: saved.preferredDate,
        timeWindow: saved.timeWindow,
        fullName: saved.fullName,
        phone: saved.phone,
        email: saved.email,
        address: saved.address,
        propertyType: saved.propertyType,
        issueNotes: saved.issueNotes,
      };
    }
    return {
      serviceId: 'plumbing',
      urgency: 'within-48h',
      preferredDate: getOffsetDateISO(1),
      timeWindow: 'Morning · 8–12',
      fullName: '',
      phone: '',
      email: '',
      address: '',
      propertyType: 'Single-family home',
      issueNotes: '',
    };
  });

  const [errors, setErrors] = useState<AlderFormErrors>({});
  const [hasSubmitAttempt, setHasSubmitAttempt] = useState(false);

  useEffect(() => {
    document.title = 'Service Request — Alder & Wrench Home Repair';
    const saved = readStorage<HomeRepairSubmission>(HOME_REPAIR_STORAGE_KEY);
    if (saved?.referenceId) {
      setExistingRefId(saved.referenceId);
    }
  }, []);

  const selectedService =
    HOME_SERVICES.find((item) => item.id === form.serviceId) ?? HOME_SERVICES[0];
  const selectedUrgency =
    URGENCY_OPTIONS.find((item) => item.id === form.urgency) ?? URGENCY_OPTIONS[1];

  function updateField<K extends keyof AlderFormState>(field: K, value: AlderFormState[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validate(state: AlderFormState): AlderFormErrors {
    const nextErrors: AlderFormErrors = {};
    if (!state.fullName.trim()) {
      nextErrors.fullName = 'Enter the contact name for this visit.';
    }
    if (!isValidPhone(state.phone)) {
      nextErrors.phone = 'Enter a valid phone number so our technician can text on arrival.';
    }
    if (!isValidEmail(state.email)) {
      nextErrors.email = 'Enter a valid email address for your visit summary.';
    }
    if (!state.address.trim() || state.address.trim().length < 6) {
      nextErrors.address = 'Enter the street address where the repair is needed.';
    }
    if (!state.preferredDate) {
      nextErrors.preferredDate = 'Choose a preferred service date.';
    }
    if (!state.issueNotes.trim() || state.issueNotes.trim().length < 10) {
      nextErrors.issueNotes = 'Add a short note (at least 10 characters) describing the issue.';
    }
    return nextErrors;
  }

  function handleFillSample() {
    const sample = createSampleHomeRepair();
    setForm({
      serviceId: sample.serviceId,
      urgency: sample.urgency,
      preferredDate: sample.preferredDate,
      timeWindow: sample.timeWindow,
      fullName: sample.fullName,
      phone: sample.phone,
      email: sample.email,
      address: sample.address,
      propertyType: sample.propertyType,
      issueNotes: sample.issueNotes,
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
      const firstErrorKey = Object.keys(nextErrors)[0];
      const target = document.getElementById(`aw-${firstErrorKey}`);
      target?.focus();
      return;
    }

    const submission: HomeRepairSubmission = {
      referenceId: existingRefId ?? generateReferenceId('AW'),
      submittedAt: new Date().toISOString(),
      serviceId: form.serviceId,
      urgency: form.urgency,
      preferredDate: form.preferredDate,
      timeWindow: form.timeWindow,
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      address: form.address.trim(),
      propertyType: form.propertyType,
      issueNotes: form.issueNotes.trim(),
    };

    writeStorage(HOME_REPAIR_STORAGE_KEY, submission);
    navigate('/home-repair/summary');
  }

  const errorCount = Object.keys(errors).length;

  return (
    <div className="theme-alder">
      <header className="aw-header">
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
              <span className="aw-step-pill aw-step-pill--active">1. Service details</span>
              <span aria-hidden="true">/</span>
              <span className="aw-step-pill">2. Summary</span>
            </div>

            <button type="button" className="aw-sample-btn" onClick={handleFillSample}>
              <ClipboardPaste size={14} aria-hidden="true" />
              <span>Fill sample</span>
            </button>
          </div>
        </div>
      </header>

      <main className="aw-shell aw-main page-enter">
        <div className="aw-page-head">
          <span className="aw-mobile-step">Step 1 of 2 — Service details</span>
          <h1 className="aw-title">Request a home repair visit</h1>
          <p className="aw-subtitle">
            Tell us what needs attention and when works best. On the next screen, you can review,
            print, or share your complete dispatch summary.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="aw-workbench">
            <div className="aw-form-sheet">
              {hasSubmitAttempt && errorCount > 0 && (
                <div className="aw-error-banner" role="alert">
                  <AlertCircle size={18} aria-hidden="true" />
                  <span>
                    Check {errorCount} highlighted {errorCount === 1 ? 'field' : 'fields'} before
                    reviewing your request.
                  </span>
                </div>
              )}

              {/* Section 1: Service selection */}
              <section className="aw-section" aria-labelledby="aw-sec-service">
                <div className="aw-section__head">
                  <h2 id="aw-sec-service" className="aw-section__title">
                    What needs attention?
                  </h2>
                  <p className="aw-section__hint">
                    Choose the closest category so we send the right stocked van.
                  </p>
                </div>

                <div className="aw-service-grid" role="group" aria-label="Service category">
                  {HOME_SERVICES.map((service) => {
                    const isSelected = form.serviceId === service.id;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        className="aw-service-tile"
                        aria-pressed={isSelected}
                        onClick={() => updateField('serviceId', service.id)}
                      >
                        <span className="aw-service-tile__left">
                          <span className="aw-service-tile__icon">
                            {getServiceIcon(service.id)}
                          </span>
                          <span>
                            <span className="aw-service-tile__name">{service.name}</span>
                            <span className="aw-service-tile__desc">{service.summary}</span>
                          </span>
                        </span>
                        <span className="aw-service-tile__price tabular-nums">
                          {service.estimate}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Section 2: Timing & urgency */}
              <section className="aw-section" aria-labelledby="aw-sec-timing">
                <div className="aw-section__head">
                  <h2 id="aw-sec-timing" className="aw-section__title">
                    Timing &amp; urgency
                  </h2>
                  <p className="aw-section__hint">
                    Pick a priority tier and an arrival window that fits your day.
                  </p>
                </div>

                <div className="aw-urgency-grid" role="group" aria-label="Urgency level">
                  {URGENCY_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={`aw-urgency-btn ${
                        option.id === 'same-day' ? 'aw-urgency-btn--urgent' : ''
                      }`}
                      aria-pressed={form.urgency === option.id}
                      onClick={() => updateField('urgency', option.id)}
                    >
                      <span className="aw-urgency-btn__label">{option.label}</span>
                      <span className="aw-urgency-btn__detail">{option.detail}</span>
                    </button>
                  ))}
                </div>

                <div className="aw-field-grid">
                  <div className="aw-field">
                    <label htmlFor="aw-preferredDate" className="aw-label">
                      Preferred date <span className="aw-required">*</span>
                    </label>
                    <input
                      id="aw-preferredDate"
                      type="date"
                      className="aw-input tabular-nums"
                      min={getOffsetDateISO(0)}
                      value={form.preferredDate}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={errors.preferredDate ? 'aw-date-err' : undefined}
                      onChange={(e) => updateField('preferredDate', e.target.value)}
                    />
                    {errors.preferredDate && (
                      <span id="aw-date-err" className="aw-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.preferredDate}
                      </span>
                    )}
                  </div>

                  <div className="aw-field">
                    <label htmlFor="aw-propertyType" className="aw-label">
                      Property type
                    </label>
                    <select
                      id="aw-propertyType"
                      className="aw-select"
                      value={form.propertyType}
                      onChange={(e) => updateField('propertyType', e.target.value as PropertyType)}
                    >
                      {PROPERTY_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="aw-field aw-field--full">
                    <span className="aw-label">Arrival window</span>
                    <div className="aw-window-group" role="group" aria-label="Arrival window">
                      {TIME_WINDOWS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          className="aw-window-pill tabular-nums"
                          aria-pressed={form.timeWindow === slot}
                          onClick={() => updateField('timeWindow', slot)}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 3: Contact & issue details */}
              <section className="aw-section" aria-labelledby="aw-sec-contact">
                <div className="aw-section__head">
                  <h2 id="aw-sec-contact" className="aw-section__title">
                    Contact &amp; address
                  </h2>
                  <p className="aw-section__hint">
                    We only use these details to confirm arrival and send your job receipt.
                  </p>
                </div>

                <div className="aw-field-grid">
                  <div className="aw-field">
                    <label htmlFor="aw-fullName" className="aw-label">
                      Full name <span className="aw-required">*</span>
                    </label>
                    <input
                      id="aw-fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="Hannah Kowalski"
                      className="aw-input"
                      value={form.fullName}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'aw-name-err' : undefined}
                      onChange={(e) => updateField('fullName', e.target.value)}
                    />
                    {errors.fullName && (
                      <span id="aw-name-err" className="aw-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.fullName}
                      </span>
                    )}
                  </div>

                  <div className="aw-field">
                    <label htmlFor="aw-phone" className="aw-label">
                      Mobile phone <span className="aw-required">*</span>
                    </label>
                    <input
                      id="aw-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="(503) 555-0194"
                      className="aw-input tabular-nums"
                      value={form.phone}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'aw-phone-err' : undefined}
                      onChange={(e) => updateField('phone', formatPhoneInput(e.target.value))}
                    />
                    {errors.phone && (
                      <span id="aw-phone-err" className="aw-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.phone}
                      </span>
                    )}
                  </div>

                  <div className="aw-field">
                    <label htmlFor="aw-email" className="aw-label">
                      Email address <span className="aw-required">*</span>
                    </label>
                    <input
                      id="aw-email"
                      type="email"
                      autoComplete="email"
                      placeholder="hannah@example.com"
                      className="aw-input"
                      value={form.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'aw-email-err' : undefined}
                      onChange={(e) => updateField('email', e.target.value)}
                    />
                    {errors.email && (
                      <span id="aw-email-err" className="aw-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="aw-field">
                    <label htmlFor="aw-address" className="aw-label">
                      Service address <span className="aw-required">*</span>
                    </label>
                    <input
                      id="aw-address"
                      type="text"
                      autoComplete="street-address"
                      placeholder="1428 NE Alberta St, Portland, OR"
                      className="aw-input"
                      value={form.address}
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={errors.address ? 'aw-address-err' : undefined}
                      onChange={(e) => updateField('address', e.target.value)}
                    />
                    {errors.address && (
                      <span id="aw-address-err" className="aw-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.address}
                      </span>
                    )}
                  </div>

                  <div className="aw-field aw-field--full">
                    <label htmlFor="aw-issueNotes" className="aw-label">
                      Describe the issue <span className="aw-required">*</span>
                    </label>
                    <textarea
                      id="aw-issueNotes"
                      className="aw-textarea"
                      placeholder="Mention location in the home, how long it has been happening, or any access notes."
                      value={form.issueNotes}
                      aria-invalid={Boolean(errors.issueNotes)}
                      aria-describedby={errors.issueNotes ? 'aw-notes-err' : undefined}
                      onChange={(e) => updateField('issueNotes', e.target.value)}
                    />
                    {errors.issueNotes && (
                      <span id="aw-notes-err" className="aw-error">
                        <AlertCircle size={14} aria-hidden="true" />
                        {errors.issueNotes}
                      </span>
                    )}
                  </div>
                </div>
              </section>
            </div>

            {/* Sticky live request summary & primary action */}
            <aside className="aw-sidebar" aria-label="Live request preview">
              <h2 className="aw-sidebar__title">Request preview</h2>

              <dl className="aw-preview-list">
                <div className="aw-preview-row">
                  <dt>Category</dt>
                  <dd>{selectedService.name}</dd>
                </div>
                <div className="aw-preview-row">
                  <dt>Typical range</dt>
                  <dd className="tabular-nums">{selectedService.estimate}</dd>
                </div>
                <div className="aw-preview-row">
                  <dt>Diagnostic fee</dt>
                  <dd className="tabular-nums">{selectedService.calloutFee}</dd>
                </div>
                <div className="aw-preview-row">
                  <dt>Priority</dt>
                  <dd>{selectedUrgency.label}</dd>
                </div>
                <div className="aw-preview-row">
                  <dt>Date</dt>
                  <dd className="tabular-nums">{formatDisplayDate(form.preferredDate)}</dd>
                </div>
                <div className="aw-preview-row">
                  <dt>Window</dt>
                  <dd className="tabular-nums">{form.timeWindow}</dd>
                </div>
              </dl>

              <p className="aw-preview-callout">
                No payment is collected online. Diagnostic fees are waived when you approve the
                repair quote on site.
              </p>

              <button type="submit" className="aw-btn aw-btn--primary aw-btn--full">
                <span>Review request</span>
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </aside>
          </div>
        </form>
      </main>
    </div>
  );
}
