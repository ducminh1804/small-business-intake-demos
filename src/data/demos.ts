import { getOffsetDateISO } from '../utils/storage';

/* ============================================================================
 * Demo 1: Alder & Wrench — Home Maintenance & Repair
 * ========================================================================== */

export const HOME_REPAIR_STORAGE_KEY = 'demo_alder_wrench_request_v1';

export type HomeServiceId = 'plumbing' | 'electrical' | 'hvac' | 'carpentry';
export type UrgencyLevel = 'same-day' | 'within-48h' | 'flexible';
export type TimeWindow = 'Morning · 8–12' | 'Afternoon · 12–4' | 'Evening · 4–7';
export type PropertyType = 'Single-family home' | 'Condo / Apartment' | 'Small commercial';

export interface HomeServiceOption {
  id: HomeServiceId;
  name: string;
  summary: string;
  estimate: string;
  calloutFee: string;
}

export const HOME_SERVICES: HomeServiceOption[] = [
  {
    id: 'plumbing',
    name: 'Plumbing repair',
    summary: 'Leaks, fixture swaps, drain clearing, water heaters',
    estimate: '$95–$220',
    calloutFee: '$65 diagnostic',
  },
  {
    id: 'electrical',
    name: 'Electrical & fixtures',
    summary: 'Outlets, dimmer switches, ceiling fans, panel checks',
    estimate: '$110–$260',
    calloutFee: '$75 diagnostic',
  },
  {
    id: 'hvac',
    name: 'Heating & cooling',
    summary: 'Seasonal tune-ups, thermostat setup, airflow issues',
    estimate: '$125–$290',
    calloutFee: '$79 diagnostic',
  },
  {
    id: 'carpentry',
    name: 'General carpentry',
    summary: 'Door alignment, drywall patches, trim, hardware',
    estimate: '$85–$195',
    calloutFee: '$55 diagnostic',
  },
];

export const URGENCY_OPTIONS: { id: UrgencyLevel; label: string; detail: string }[] = [
  { id: 'same-day', label: 'Same-day urgent', detail: 'Priority dispatch (+$35)' },
  { id: 'within-48h', label: 'Within 48 hours', detail: 'Standard scheduling' },
  { id: 'flexible', label: 'Flexible this week', detail: 'Best slot availability' },
];

export const TIME_WINDOWS: TimeWindow[] = [
  'Morning · 8–12',
  'Afternoon · 12–4',
  'Evening · 4–7',
];

export const PROPERTY_TYPES: PropertyType[] = [
  'Single-family home',
  'Condo / Apartment',
  'Small commercial',
];

export interface HomeRepairSubmission {
  referenceId: string;
  submittedAt: string;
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

export function createSampleHomeRepair(): HomeRepairSubmission {
  return {
    referenceId: 'AW-4821',
    submittedAt: new Date().toISOString(),
    serviceId: 'plumbing',
    urgency: 'within-48h',
    preferredDate: getOffsetDateISO(2),
    timeWindow: 'Morning · 8–12',
    fullName: 'Hannah Kowalski',
    phone: '(503) 555-0194',
    email: 'hannah.kowalski@oakmail.example',
    address: '1428 NE Alberta St, Portland, OR 97211',
    propertyType: 'Single-family home',
    issueNotes:
      'Slow drip under the kitchen sink P-trap whenever the dishwasher drains. Shut-off valve is accessible and dry.',
  };
}

/* ============================================================================
 * Demo 2: Kestrel Brand Works — Design & Web Studio
 * ========================================================================== */

export const STUDIO_BRIEF_STORAGE_KEY = 'demo_kestrel_studio_brief_v1';

export type StudioScopeId =
  | 'brand-identity'
  | 'marketing-site'
  | 'web-application'
  | 'ux-redesign'
  | 'monthly-retainer';

export interface StudioScopeOption {
  id: StudioScopeId;
  label: string;
  hint: string;
}

export const STUDIO_SCOPES: StudioScopeOption[] = [
  { id: 'brand-identity', label: 'Brand identity', hint: 'Visual system, typography, guidelines' },
  { id: 'marketing-site', label: 'Marketing website', hint: 'Responsive multi-page site & CMS' },
  { id: 'web-application', label: 'Web application', hint: 'Custom intake flows, portals, dashboards' },
  { id: 'ux-redesign', label: 'UX audit & redesign', hint: 'Mobile conversion & usability refresh' },
  { id: 'monthly-retainer', label: 'Ongoing support', hint: 'Design and front-end iteration' },
];

export const STUDIO_BUDGETS = [
  '$2,500–$5,000',
  '$5,000–$12,000',
  '$12,000–$25,000',
  '$25,000+',
] as const;

export type StudioBudget = (typeof STUDIO_BUDGETS)[number];

export const STUDIO_TIMELINES = [
  'Under 4 weeks',
  '1–2 months',
  'Next quarter',
  'Flexible',
] as const;

export type StudioTimeline = (typeof STUDIO_TIMELINES)[number];

export interface StudioBriefSubmission {
  referenceId: string;
  submittedAt: string;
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

export function createSampleStudioBrief(): StudioBriefSubmission {
  return {
    referenceId: 'KB-2026-091',
    submittedAt: new Date().toISOString(),
    fullName: 'Devon Okafor',
    email: 'devon@harborroast.example',
    company: 'Harbor Roast Coffee',
    website: 'harborroast.example',
    scopes: ['brand-identity', 'marketing-site'],
    budget: '$5,000–$12,000',
    timeline: '1–2 months',
    projectGoals:
      'We are opening a second roastery location and need a faster mobile site with a simple wholesale inquiry workflow for local cafes.',
    referralSource: 'Referred by a fellow business owner',
  };
}

/* ============================================================================
 * Demo 3: Linden Care Studio — Physiotherapy & Wellness Clinic
 * ========================================================================== */

export const WELLNESS_STORAGE_KEY = 'demo_linden_care_booking_v1';

export type TreatmentId = 'physio-assessment' | 'deep-tissue' | 'mobility-posture' | 'prenatal-care';
export type VisitType = 'First-time guest' | 'Returning guest';

export interface TreatmentOption {
  id: TreatmentId;
  name: string;
  duration: string;
  price: string;
  description: string;
}

export const WELLNESS_TREATMENTS: TreatmentOption[] = [
  {
    id: 'physio-assessment',
    name: 'Initial physiotherapy assessment',
    duration: '60 min',
    price: '$120',
    description: 'Movement screening, hands-on relief, and a take-home recovery plan.',
  },
  {
    id: 'deep-tissue',
    name: 'Deep tissue recovery',
    duration: '60 min',
    price: '$115',
    description: 'Targeted myofascial release for neck, shoulders, and lower back tension.',
  },
  {
    id: 'mobility-posture',
    name: 'Mobility & posture session',
    duration: '45 min',
    price: '$85',
    description: 'Focused joint work and ergonomic adjustments for desk-heavy weeks.',
  },
  {
    id: 'prenatal-care',
    name: 'Prenatal comfort therapy',
    duration: '75 min',
    price: '$140',
    description: 'Supportive side-lying relief tailored for second and third trimesters.',
  },
];

export const PRACTITIONERS = [
  'Any available practitioner',
  'Dr. Mei-Ling Zhou, DPT',
  'Tomás Herrera, LMT',
  'Claire Lindholm, PT',
] as const;

export type PractitionerName = (typeof PRACTITIONERS)[number];

export const WELLNESS_TIME_SLOTS = [
  '09:00',
  '10:30',
  '13:00',
  '14:30',
  '16:00',
  '17:30',
] as const;

export type WellnessTimeSlot = (typeof WELLNESS_TIME_SLOTS)[number];

export interface WellnessBookingSubmission {
  referenceId: string;
  submittedAt: string;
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

export function createSampleWellnessBooking(): WellnessBookingSubmission {
  return {
    referenceId: 'LC-7392',
    submittedAt: new Date().toISOString(),
    treatmentId: 'deep-tissue',
    practitioner: 'Dr. Mei-Ling Zhou, DPT',
    appointmentDate: getOffsetDateISO(3),
    timeSlot: '14:30',
    fullName: 'Priya Subramanian',
    phone: '(206) 555-0148',
    email: 'priya.s@meadowmail.example',
    visitType: 'First-time guest',
    focusNotes:
      'Persistent stiffness across the right upper shoulder and neck after long coding sessions. Prefer medium-firm pressure.',
  };
}
