import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  FileText,
  Layers,
  Printer,
  RotateCcw,
  Smartphone,
} from 'lucide-react';
import {
  HOME_REPAIR_STORAGE_KEY,
  STUDIO_BRIEF_STORAGE_KEY,
  WELLNESS_STORAGE_KEY,
  createSampleHomeRepair,
  createSampleStudioBrief,
  createSampleWellnessBooking,
} from '../data/demos';
import { writeStorage } from '../utils/storage';
import '../styles/hub.css';

interface DemoCardItem {
  id: 'alder' | 'kestrel' | 'linden';
  businessName: string;
  sector: string;
  toneLabel: string;
  routeLabel: string;
  formPath: string;
  summaryPath: string;
  specimenHeadline: string;
  stepOneLabel: string;
  stepTwoLabel: string;
  description: string;
  highlights: string[];
  swatches: string[];
  seedSample: () => void;
}

export function HubPage() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'Small Business Two-Page App Demos — Live Portfolio Showcase';
  }, []);

  const demos: DemoCardItem[] = [
    {
      id: 'alder',
      businessName: 'Alder & Wrench',
      sector: 'Local Home Repair & Dispatch',
      toneLabel: 'Light · Workbench',
      routeLabel: '/home-repair',
      formPath: '/home-repair',
      summaryPath: '/home-repair/summary',
      specimenHeadline: 'Schedule a neighborhood technician',
      stepOneLabel: 'Service & timing',
      stepTwoLabel: 'Dispatch ticket',
      description:
        'A utilitarian two-column workbench tailored for trades and home services. Customers pick a repair type, choose urgency and a preferred window, and get a clean dispatch ticket.',
      highlights: [
        'Selectable service tiles with upfront estimates',
        'Live sidebar preview updates as you type',
        'Auto-formatted phone and instant field validation',
        'Printable dispatch ticket with persistent edit flow',
      ],
      swatches: [
        'var(--spec-aw-paper)',
        'var(--spec-aw-ink)',
        'var(--spec-aw-accent)',
        'var(--spec-aw-signal)',
      ],
      seedSample: () => {
        writeStorage(HOME_REPAIR_STORAGE_KEY, createSampleHomeRepair());
        navigate('/home-repair/summary');
      },
    },
    {
      id: 'kestrel',
      businessName: 'Kestrel Brand Works',
      sector: 'Design & Consulting Studio',
      toneLabel: 'Dark · Dossier',
      routeLabel: '/studio-brief',
      formPath: '/studio-brief',
      summaryPath: '/studio-brief/summary',
      specimenHeadline: 'Start a focused project inquiry',
      stepOneLabel: 'Scope & goals',
      stepTwoLabel: 'Brief dossier',
      description:
        'A dark-surface studio inquiry flow built for agencies and consultants. Supports multi-select deliverables, budget and timeline tiers, and exports a clean Markdown brief.',
      highlights: [
        'Multi-select scope chips with live progress rail',
        'Budget and launch timeline pill selectors',
        'One-click Copy Markdown for Notion or email',
        'Auto-flips to crisp light ink for PDF printing',
      ],
      swatches: [
        'var(--spec-kb-paper)',
        'var(--spec-kb-surface)',
        'var(--spec-kb-ink)',
        'var(--spec-kb-accent)',
      ],
      seedSample: () => {
        writeStorage(STUDIO_BRIEF_STORAGE_KEY, createSampleStudioBrief());
        navigate('/studio-brief/summary');
      },
    },
    {
      id: 'linden',
      businessName: 'Linden Care Studio',
      sector: 'Physiotherapy & Wellness Clinic',
      toneLabel: 'Sage · Calm Sheet',
      routeLabel: '/wellness-booking',
      formPath: '/wellness-booking',
      summaryPath: '/wellness-booking/summary',
      specimenHeadline: 'Book a calm recovery session',
      stepOneLabel: 'Treatment & slot',
      stepTwoLabel: 'Visit pass',
      description:
        'An unhurried, accessible appointment sheet suited for clinics, salons, and local wellness practices. Pairs treatment selection and time slots with a printable visit pass.',
      highlights: [
        'Clear treatment rows with duration and fee',
        'Practitioner preference and tappable time grid',
        'Tailored arrival checklist for first-time guests',
        'Mobile-first 48px touch targets throughout',
      ],
      swatches: [
        'var(--spec-lc-paper)',
        'var(--spec-lc-surface)',
        'var(--spec-lc-ink)',
        'var(--spec-lc-accent)',
      ],
      seedSample: () => {
        writeStorage(WELLNESS_STORAGE_KEY, createSampleWellnessBooking());
        navigate('/wellness-booking/summary');
      },
    },
  ];

  return (
    <div className="theme-hub">
      <header className="hub-header">
        <div className="hub-shell hub-header__inner">
          <Link to="/" className="hub-brand">
            <span className="hub-brand__mark" aria-hidden="true">
              <Layers size={15} strokeWidth={2.2} />
            </span>
            <span>IntakeFlow Demos</span>
          </Link>

          <nav className="hub-header__nav" aria-label="Live application demos">
            <Link to="/home-repair" className="hub-nav-link">
              Alder &amp; Wrench
            </Link>
            <Link to="/studio-brief" className="hub-nav-link">
              Kestrel Studio
            </Link>
            <Link to="/wellness-booking" className="hub-nav-link">
              Linden Care
            </Link>
          </nav>

          <span className="hub-header__badge">3 live demos</span>
        </div>
      </header>

      <main className="hub-shell page-enter">
        <section className="hub-intro" aria-labelledby="hub-heading">
          <div className="hub-intro__grid">
            <div>
              <h1 id="hub-heading" className="hub-intro__title">
                Two-page small business intake apps, ready to ship.
              </h1>
              <p className="hub-intro__lead">
                Three distinct interactive concepts showing how a clean two-page flow — contact and
                service intake on Page 1, structured confirmation summary on Page 2 — adapts to
                different small business brands. Every demo includes a one-click sample filler so you
                can test the full flow in seconds.
              </p>
            </div>

            <div className="hub-capabilities" aria-label="Built-in capabilities">
              <div className="hub-cap-item">
                <Smartphone size={17} aria-hidden="true" />
                <span>Mobile-first layout tested down to 320px width</span>
              </div>
              <div className="hub-cap-item">
                <RotateCcw size={17} aria-hidden="true" />
                <span>Persistent state across refresh and Edit flow</span>
              </div>
              <div className="hub-cap-item">
                <Printer size={17} aria-hidden="true" />
                <span>Print-ready PDF summary and clipboard copy</span>
              </div>
              <div className="hub-cap-item">
                <FileText size={17} aria-hidden="true" />
                <span>Zero backend lock-in — ready for email or CRM hooks</span>
              </div>
            </div>
          </div>
        </section>

        <section className="hub-list" aria-label="Interactive templates">
          {demos.map((demo) => (
            <article key={demo.id} className="hub-row">
              <div className="hub-row__body">
                <div>
                  <div className="hub-row__meta">
                    <span className="hub-row__sector">{demo.sector}</span>
                    <span className="hub-row__route">{demo.routeLabel}</span>
                  </div>

                  <h2 className="hub-row__title">{demo.businessName}</h2>
                  <p className="hub-row__desc">{demo.description}</p>

                  <ul className="hub-row__highlights">
                    {demo.highlights.map((item) => (
                      <li key={item}>
                        <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="hub-row__actions">
                  <Link to={demo.formPath} className="hub-btn hub-btn--primary">
                    <span>Open demo</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    className="hub-btn hub-btn--secondary"
                    onClick={demo.seedSample}
                  >
                    <span>Preview summary</span>
                  </button>
                </div>
              </div>

              <div
                className={`hub-specimen hub-specimen--${demo.id}`}
                aria-label={`${demo.businessName} visual direction`}
              >
                <div className="hub-specimen__top">
                  <div className="hub-specimen__swatches" aria-hidden="true">
                    {demo.swatches.map((token) => (
                      <span
                        key={token}
                        className="hub-swatch"
                        style={{ backgroundColor: token }}
                      />
                    ))}
                  </div>
                  <span className="hub-specimen__tone">{demo.toneLabel}</span>
                </div>

                <p className="hub-specimen__headline">{demo.specimenHeadline}</p>

                <div className="hub-specimen__flow">
                  <div className="hub-specimen__step">
                    <span className="hub-specimen__step-num">Page 1</span>
                    <span className="hub-specimen__step-label">{demo.stepOneLabel}</span>
                  </div>
                  <ArrowRight size={15} aria-hidden="true" />
                  <div className="hub-specimen__step">
                    <span className="hub-specimen__step-num">Page 2</span>
                    <span className="hub-specimen__step-label">{demo.stepTwoLabel}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="hub-footer">
        <div className="hub-shell hub-footer__inner">
          <span>Customizable to your brand colors, service fields, and email/webhook endpoint.</span>
          <span className="hub-footer__meta">React · TypeScript · Vercel / Netlify ready</span>
        </div>
      </footer>
    </div>
  );
}
