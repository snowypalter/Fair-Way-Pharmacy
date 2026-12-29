import React, { useState, useRef } from 'react';
import {
  Phone,
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  MapPin,
  Mail,
  Clock,
  Printer,
  Check,
  Copy,
  FileText,
} from 'lucide-react';
import pharmacyCounterImg from './assets/images/pharmacy_counter_roanoke_1798545623372.jpg';

type FeeTier = 'standard' | 'vip';
type ContactTopic =
  | 'Price Check'
  | 'VIP Membership'
  | 'Prescription Transfer'
  | 'General Question';

interface ResourceItem {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  details: string;
  ctaLabel: string;
  ctaTopic: ContactTopic;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const PHARMACY_IMAGE_URL = pharmacyCounterImg;

const RESOURCES: ResourceItem[] = [
  {
    id: 'transfer-rx',
    kicker: 'Patient Guide',
    title: 'Transferring a Prescription',
    summary:
      'Switch your current prescriptions to Fair Way Pharmacy in minutes—we handle calling your previous pharmacy for you.',
    details:
      'Just share your current pharmacy name and phone number, or ask your prescriber to send new prescriptions directly to Fair Way Pharmacy at 2311 Sanford Ave SW, Roanoke, VA 24014 (Fax: 833-308-3108). Most transfers are completed within one business day.',
    ctaLabel: 'Ask About a Transfer',
    ctaTopic: 'Prescription Transfer',
  },
  {
    id: 'cost-plus-explained',
    kicker: 'Pricing Model',
    title: 'How Cost-Plus Works',
    summary:
      'Why skipping pharmacy benefit managers lets you pay exact wholesale acquisition cost plus one flat dispensing fee.',
    details:
      'Traditional insurance copays often hide steep markups set by middlemen. At Fair Way Pharmacy, you see the exact price we pay to acquire your medication and add just a flat $12 dispensing fee—or $5 for VIP Members.',
    ctaLabel: 'Request a Price Check',
    ctaTopic: 'Price Check',
  },
  {
    id: 'wednesday-hours',
    kicker: 'Roanoke Hours',
    title: 'Extended Wednesday Hours',
    summary:
      'Need to pick up after work? Our Roanoke counter stays open until 8:00 PM every Wednesday evening.',
    details:
      'We are open Monday, Tuesday, Thursday, and Friday from 10:00 AM to 6:00 PM, and stay open late on Wednesdays from 10:00 AM to 8:00 PM so commuters and families have extra time to pick up prescriptions.',
    ctaLabel: 'Contact Our Team',
    ctaTopic: 'General Question',
  },
];

const FAQS: FaqItem[] = [
  {
    id: 'insurance-needed',
    question: 'Do I need insurance to use Fair Way Pharmacy?',
    answer:
      'No. Fair Way Pharmacy is 100% insurance-free and does not bill insurance plans. That eliminates prior authorizations, network restrictions, and hidden middleman markups—meaning your out-of-pocket price is often lower than a commercial insurance copay.',
  },
  {
    id: 'dispensing-fee',
    question: 'How does the $12 vs. $5 dispensing fee work?',
    answer:
      'Every prescription is priced transparently: our exact acquisition cost for the medication plus a flat $12 dispensing fee. VIP Members pay a flat $5 dispensing fee instead, saving $7 on every single prescription filled.',
  },
  {
    id: 'transfer-process',
    question: 'How do I transfer my prescription to Fair Way Pharmacy?',
    answer:
      'Call us at 540-524-9983 or stop by 2311 Sanford Ave SW in Roanoke with your current prescription bottle or pharmacy details. Our team will reach out to your previous pharmacy to move your active refills over smoothly, or your doctor can e-prescribe or fax us at 833-308-3108.',
  },
  {
    id: 'opening-hours',
    question: 'When are you open?',
    answer:
      'We are open Monday, Tuesday, Thursday, and Friday from 10:00 AM – 6:00 PM, and we offer extended evening hours every Wednesday from 10:00 AM – 8:00 PM. We are closed on Saturday and Sunday.',
  },
];

/**
 * Exact dot-matrix pharmacy cross emblem inspired by Fair Way Pharmacy's signboard:
 * circular cluster of dots divided by a negative-space cross (+),
 * transitioning vertically from cerulean sky blue (#0EA5E9) to mint-emerald (#4ADE80).
 */
const QUADRANT_DOTS: Array<[number, number]> = [
  // Row nearest horizontal cross arm (4 dots)
  [1, 1],
  [2, 1],
  [3, 1],
  [4, 1],
  // Second row (4 dots)
  [1, 2],
  [2, 2],
  [3, 2],
  [4, 2],
  // Third row (3 dots)
  [1, 3],
  [2, 3],
  [3, 3],
  // Outermost row (2 dots)
  [1, 4],
  [2, 4],
];

function DottedCrossEmblem({
  className = 'w-10 h-10',
  gradientId = 'fairway-dot-gradient',
}: {
  className?: string;
  gradientId?: string;
}) {
  const center = 30;
  const gapOffset = 4.2;
  const pitch = 5.1;
  const radius = 2.05;

  const dots: Array<{ cx: number; cy: number }> = [];
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const [col, row] of QUADRANT_DOTS) {
        dots.push({
          cx: center + sx * (gapOffset + (col - 1) * pitch),
          cy: center + sy * (gapOffset + (row - 1) * pitch),
        });
      }
    }
  }

  return (
    <svg
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="30"
          y1="6"
          x2="30"
          y2="54"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="48%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#4ADE80" />
        </linearGradient>
      </defs>
      <g fill={`url(#${gradientId})`}>
        {dots.map((dot, idx) => (
          <circle key={idx} cx={dot.cx} cy={dot.cy} r={radius} />
        ))}
      </g>
    </svg>
  );
}

function SignboardArc({
  className = 'w-full h-3',
  gradientId = 'fairway-horizon-arc',
}: {
  className?: string;
  gradientId?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="7"
          x2="360"
          y2="7"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0" />
          <stop offset="25%" stopColor="#0EA5E9" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="1" />
          <stop offset="75%" stopColor="#0EA5E9" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M8 11C95 2 265 2 352 11"
        stroke={`url(#${gradientId})`}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BrandLockup({
  variant = 'light',
  emblemId,
}: {
  variant?: 'light' | 'dark';
  emblemId: string;
}) {
  const isDark = variant === 'dark';
  return (
    <div className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 ${
          isDark ? 'bg-white/5' : 'bg-[#0B1220]'
        }`}
      >
        <DottedCrossEmblem className="w-8 h-8" gradientId={emblemId} />
      </div>
      <div className="flex flex-col justify-center leading-none">
        <span
          className={`font-script text-[1.45rem] leading-[0.9] -mb-0.5 ${
            isDark ? 'text-[#4ADE80]' : 'text-[#059669]'
          }`}
        >
          Fair Way
        </span>
        <span
          className={`font-display text-[11px] font-bold uppercase tracking-[0.24em] leading-none mt-1 ${
            isDark ? 'text-white' : 'text-[#0B1220]'
          }`}
        >
          PHARMACY
        </span>
      </div>
    </div>
  );
}

function formatCurrency(value: number): string {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function App() {
  // Navigation & UI state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  // Calculator state ($1 to $200, default $15)
  const [acquisitionCost, setAcquisitionCost] = useState<number>(15);
  const [feeTier, setFeeTier] = useState<FeeTier>('standard');

  // Resources expandable preview state
  const [expandedResourceId, setExpandedResourceId] = useState<string | null>(
    'transfer-rx'
  );

  // FAQ accordion state
  const [openFaqId, setOpenFaqId] = useState<string | null>('insurance-needed');

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactMethod, setContactMethod] = useState('');
  const [contactTopic, setContactTopic] =
    useState<ContactTopic>('Price Check');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [addressCopied, setAddressCopied] = useState(false);

  // Footer newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState<string | null>(null);

  const contactNameInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 4200);
  };

  const scrollToContactWithTopic = (topic: ContactTopic) => {
    setContactTopic(topic);
    setContactSubmitted(false);
    setContactError(null);
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.setTimeout(() => {
      contactNameInputRef.current?.focus({ preventScroll: true });
    }, 450);
  };

  const handleAcquisitionInputChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const raw = Number(e.target.value);
    if (Number.isNaN(raw)) {
      setAcquisitionCost(1);
      return;
    }
    const clamped = Math.min(200, Math.max(1, Math.round(raw)));
    setAcquisitionCost(clamped);
  };

  const dispensingFee = feeTier === 'vip' ? 5 : 12;
  const estimatedTotal = acquisitionCost + dispensingFee;
  const standardTotal = acquisitionCost + 12;
  const vipTotal = acquisitionCost + 5;
  const sliderPercent = ((acquisitionCost - 1) / (200 - 1)) * 100;

  const handleCopyAddress = async () => {
    const address = '2311 Sanford Ave SW, Roanoke, VA 24014';
    try {
      await navigator.clipboard.writeText(address);
      setAddressCopied(true);
      showToast('Address copied to clipboard.');
      window.setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      showToast(address);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = contactName.trim();
    const trimmedMethod = contactMethod.trim();
    const trimmedMessage = contactMessage.trim();

    if (!trimmedName) {
      setContactError('Please enter your name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const digitsOnly = trimmedMethod.replace(/\D/g, '');
    if (!emailRegex.test(trimmedMethod) && digitsOnly.length < 7) {
      setContactError(
        'Please enter a valid email address or 10-digit phone number.'
      );
      return;
    }

    if (!trimmedMessage) {
      setContactError('Please add a brief note about how we can help.');
      return;
    }

    setContactError(null);
    setContactSubmitted(true);
  };

  const handleResetContact = () => {
    setContactName('');
    setContactMethod('');
    setContactMessage('');
    setContactError(null);
    setContactSubmitted(false);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newsletterEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) {
      setNewsletterError('Enter a valid email address.');
      return;
    }
    setNewsletterError(null);
    setNewsletterEmail('');
    showToast(
      `Subscribed ${trimmed} for Fair Way Pharmacy updates (design preview).`
    );
  };

  return (
    <div className="min-h-screen bg-white text-[#0B1220] flex flex-col">
      {/* Live confirmation toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm rounded-xl border border-[#0EA5E9]/30 bg-[#0B1220] px-4 py-3 text-sm font-medium text-white shadow-lg flex items-center gap-3"
        >
          <Check className="w-4 h-4 shrink-0 text-[#4ADE80]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Sticky Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Dotted Cross Emblem + Fair Way Script / PHARMACY Wordmark */}
          <a
            href="#top"
            aria-label="Fair Way Pharmacy Home"
            className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
          >
            <BrandLockup variant="light" emblemId="header-dot-gradient" />
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#475569]"
          >
            <a
              href="#how-it-works"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B1220] hover:underline decoration-[#0EA5E9] decoration-2 underline-offset-4 transition-colors"
            >
              How It Works
            </a>
            <a
              href="#vip-savings"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B1220] hover:underline decoration-[#0EA5E9] decoration-2 underline-offset-4 transition-colors"
            >
              VIP Savings
            </a>
            <a
              href="#price-list"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B1220] hover:underline decoration-[#0EA5E9] decoration-2 underline-offset-4 transition-colors"
            >
              Price List
            </a>
            <a
              href="#faq"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B1220] hover:underline decoration-[#0EA5E9] decoration-2 underline-offset-4 transition-colors"
            >
              FAQ
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#0B1220] hover:underline decoration-[#0EA5E9] decoration-2 underline-offset-4 transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="tel:5405249983"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0B1220] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#162238] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
            >
              <Phone
                className="w-4 h-4 shrink-0 text-[#4ADE80]"
                aria-hidden="true"
              />
              <span className="hidden sm:inline">Call 540-524-9983</span>
              <span className="sm:hidden">Call Us</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] text-[#0B1220] hover:bg-[#F6FAFC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-[#E2E8F0] bg-white px-4 py-4 space-y-1"
          >
            {[
              { label: 'How It Works', href: '#how-it-works' },
              { label: 'VIP Savings', href: '#vip-savings' },
              { label: 'Price List', href: '#price-list' },
              { label: 'FAQ', href: '#faq' },
              { label: 'Contact', href: '#contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#0B1220] hover:bg-[#F6FAFC] hover:text-[#0369A1] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* 2. Hero Section */}
        <section className="bg-white py-14 sm:py-20 lg:py-24 border-b border-[#E2E8F0]">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Core Proposition */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-sm font-semibold text-[#0369A1] tracking-tight">
                  Roanoke&apos;s Own Cost-Plus Pharmacy{' '}
                  <span aria-hidden="true" className="mx-1.5 text-[#94A3B8]">
                    ·
                  </span>{' '}
                  <span className="text-[#047857]">No Insurance Needed</span>
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#0B1220] text-balance">
                  Cut out the middlemen. Fill with savings!
                </h1>

                <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#475569]">
                  Insurance-free, hassle-free, 100% transparent pricing right
                  here in Roanoke. Every prescription is priced at the exact
                  acquisition cost of the medication plus a flat{' '}
                  <span className="font-semibold text-[#0B1220]">
                    $12 dispensing fee
                  </span>
                  —or just{' '}
                  <span className="font-semibold text-[#047857]">
                    $5 for VIP Members
                  </span>
                  . Out-of-pocket costs are typically lower than commercial
                  insurance copays.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#calculator"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#0B1220] px-6 py-3 text-sm sm:text-base font-semibold text-white whitespace-nowrap hover:bg-[#162238] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                  >
                    <span>Estimate Your Cost</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 text-[#4ADE80]"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#CBD5E1] bg-white px-6 py-3 text-sm sm:text-base font-semibold text-[#0B1220] whitespace-nowrap hover:border-[#0284C7] hover:bg-[#F6FAFC] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                  >
                    Check Hours &amp; Location
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E2E8F0] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#475569]">
                  <span>2311 Sanford Ave SW, Roanoke, VA</span>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline text-[#CBD5E1]"
                  >
                    /
                  </span>
                  <span>Open Wednesdays until 8:00 PM</span>
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline text-[#CBD5E1]"
                  >
                    /
                  </span>
                  <span>Zero hidden markups</span>
                </div>
              </div>

              {/* Right Column: Signboard-Inspired Transparent Price Breakdown Card */}
              <div className="lg:col-span-5 flex">
                <div className="w-full rounded-2xl border border-[#E2E8F0] bg-[#F6FAFC] overflow-hidden flex flex-col justify-between">
                  <div>
                    {/* Dark Signboard Header honoring the actual Roanoke sign */}
                    <div className="bg-[#0B1220] px-6 pt-6 pb-4 text-white">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <DottedCrossEmblem
                            className="w-11 h-11 shrink-0"
                            gradientId="hero-card-dot-gradient"
                          />
                          <div>
                            <p className="font-script text-[1.75rem] leading-[0.85] text-[#4ADE80]">
                              Fair Way
                            </p>
                            <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-white mt-1">
                              PHARMACY
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-medium text-[#38BDF8] whitespace-nowrap">
                          Illustrative
                        </span>
                      </div>
                      <SignboardArc
                        className="w-full h-2.5 mt-3"
                        gradientId="hero-horizon-arc"
                      />
                    </div>

                    <div className="p-6 sm:p-7 space-y-4">
                      <div>
                        <p className="text-xs font-medium text-[#475569]">
                          Transparent Price Breakdown
                        </p>
                        <div className="mt-2 flex items-baseline justify-between gap-4 text-sm">
                          <span className="text-[#475569]">
                            Sample Medication Acquisition Cost
                          </span>
                          <span className="font-mono font-semibold text-[#0B1220] tabular-nums">
                            $18.00
                          </span>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 space-y-3">
                        <div className="flex items-baseline justify-between gap-4 text-sm">
                          <span className="font-medium text-[#0B1220]">
                            Standard Dispensing Fee
                          </span>
                          <span className="font-mono text-[#0B1220] tabular-nums">
                            +$12.00
                          </span>
                        </div>
                        <div className="pt-2.5 border-t border-[#E2E8F0] flex items-baseline justify-between gap-4">
                          <span className="text-sm font-semibold text-[#0B1220]">
                            Standard Patient Total
                          </span>
                          <span className="font-mono text-lg font-semibold text-[#0B1220] tabular-nums">
                            $30.00
                          </span>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#10B981]/30 bg-[#ECFDF5] p-4 space-y-2.5">
                        <div className="flex items-center justify-between gap-3 text-sm">
                          <span className="font-semibold text-[#047857]">
                            VIP Member Dispensing Fee
                          </span>
                          <span className="font-mono font-semibold text-[#047857] tabular-nums">
                            +$5.00
                          </span>
                        </div>
                        <div className="pt-2.5 border-t border-[#10B981]/20 flex items-baseline justify-between gap-4">
                          <span className="text-sm font-semibold text-[#047857]">
                            VIP Member Total
                          </span>
                          <span className="font-mono text-xl font-bold text-[#047857] tabular-nums">
                            $23.00
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-[#D97706]">
                          VIP Membership saves $7.00 on every prescription fill
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="px-6 sm:px-7 pb-6 pt-3 border-t border-[#E2E8F0] text-xs leading-relaxed text-[#475569]">
                    Sample numbers above are an illustrative example only. Call{' '}
                    <a
                      href="tel:5405249983"
                      className="font-semibold text-[#0369A1] underline underline-offset-2"
                    >
                      540-524-9983
                    </a>{' '}
                    for exact acquisition costs on your prescriptions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Interactive Cost-Plus Fee Calculator */}
        <section
          id="calculator"
          className="scroll-mt-20 bg-[#F6FAFC] py-16 sm:py-20 border-b border-[#E2E8F0]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0369A1]">
                Cost-Plus Estimator
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1220] text-balance">
                See the math before you fill
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                Slide or type an example medication acquisition cost below to
                compare our Standard $12 flat fee with our VIP Member $5 flat
                fee.
              </p>
            </div>

            <div className="mt-10 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Controls Column */}
                <div className="lg:col-span-7 space-y-8">
                  {/* Acquisition Cost Slider + Input */}
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <label
                        htmlFor="acquisition-cost-number"
                        className="text-base font-semibold text-[#0B1220]"
                      >
                        Medication Acquisition Cost ($)
                      </label>
                      <div className="flex items-center rounded-xl border border-[#CBD5E1] bg-[#F6FAFC] px-3 py-2 focus-within:border-[#0284C7] focus-within:ring-2 focus-within:ring-[#0284C7]/15">
                        <span
                          className="font-mono text-base font-semibold text-[#475569] mr-1"
                          aria-hidden="true"
                        >
                          $
                        </span>
                        <input
                          id="acquisition-cost-number"
                          type="number"
                          min={1}
                          max={200}
                          step={1}
                          value={acquisitionCost}
                          onChange={handleAcquisitionInputChange}
                          className="w-20 bg-transparent font-mono text-lg font-semibold text-[#0B1220] tabular-nums focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="mt-5">
                      <input
                        id="acquisition-cost-slider"
                        type="range"
                        min={1}
                        max={200}
                        step={1}
                        value={acquisitionCost}
                        onChange={handleAcquisitionInputChange}
                        aria-label="Medication Acquisition Cost in dollars"
                        style={{
                          background: `linear-gradient(to right, #0EA5E9 0%, #10B981 ${sliderPercent}%, #E2E8F0 ${sliderPercent}%, #E2E8F0 100%)`,
                        }}
                        className="fairway-slider w-full"
                      />
                      <div className="mt-2.5 flex items-center justify-between text-xs font-mono text-[#475569] tabular-nums">
                        <span>$1</span>
                        <span>$50</span>
                        <span>$100</span>
                        <span>$150</span>
                        <span>$200</span>
                      </div>
                    </div>
                  </div>

                  {/* Pricing Tier Toggle */}
                  <div>
                    <p className="text-sm font-semibold text-[#0B1220] mb-3">
                      Select Pricing Tier
                    </p>
                    <div
                      role="group"
                      aria-label="Dispensing fee tier"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-[#F6FAFC] p-1.5 border border-[#E2E8F0]"
                    >
                      <button
                        type="button"
                        onClick={() => setFeeTier('standard')}
                        aria-pressed={feeTier === 'standard'}
                        className={`min-h-[46px] rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                          feeTier === 'standard'
                            ? 'bg-white text-[#0B1220] border border-[#CBD5E1]'
                            : 'text-[#475569] hover:text-[#0B1220]'
                        }`}
                      >
                        Standard ($12 flat fee)
                      </button>

                      <button
                        type="button"
                        onClick={() => setFeeTier('vip')}
                        aria-pressed={feeTier === 'vip'}
                        className={`min-h-[46px] rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] ${
                          feeTier === 'vip'
                            ? 'bg-[#0B1220] text-[#4ADE80]'
                            : 'text-[#475569] hover:text-[#0B1220]'
                        }`}
                      >
                        VIP Member ($5 flat fee)
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-[#475569]">
                    Illustrative estimate only. Contact the pharmacy for exact
                    medication acquisition costs.
                  </p>
                </div>

                {/* Live Calculation Breakdown Column */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F6FAFC] p-6 space-y-5">
                    <div className="space-y-3 pb-4 border-b border-[#E2E8F0]">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#475569]">Acquisition Cost</span>
                        <span className="font-mono font-semibold text-[#0B1220] tabular-nums">
                          {formatCurrency(acquisitionCost)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#475569]">
                          {feeTier === 'vip'
                            ? 'VIP Member Dispensing Fee'
                            : 'Standard Dispensing Fee'}
                        </span>
                        <span className="font-mono font-semibold text-[#0B1220] tabular-nums">
                          +{formatCurrency(dispensingFee)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-display text-base font-bold text-[#0B1220]">
                        Estimated Total Price
                      </span>
                      <span className="font-mono text-3xl font-bold text-[#047857] tabular-nums">
                        {formatCurrency(estimatedTotal)}
                      </span>
                    </div>

                    {/* VIP $5 Savings Callout using warm amber accent */}
                    <div className="rounded-xl border border-[#D97706]/30 bg-[#FFFBEB] p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[#B45309]">
                          VIP $5 Savings Callout
                        </span>
                        <span className="font-mono text-sm font-bold text-[#D97706] tabular-nums">
                          $7 saved per fill
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#78350F]">
                        {feeTier === 'vip' ? (
                          <>
                            You pay{' '}
                            <span className="font-mono font-semibold tabular-nums">
                              {formatCurrency(vipTotal)}
                            </span>{' '}
                            instead of{' '}
                            <span className="font-mono font-semibold tabular-nums">
                              {formatCurrency(standardTotal)}
                            </span>{' '}
                            — saving $7.00 every prescription fill.
                          </>
                        ) : (
                          <>
                            Switch to VIP Member ($5 flat fee) to lower this
                            estimate from{' '}
                            <span className="font-mono font-semibold tabular-nums">
                              {formatCurrency(standardTotal)}
                            </span>{' '}
                            to{' '}
                            <span className="font-mono font-semibold tabular-nums">
                              {formatCurrency(vipTotal)}
                            </span>
                            .
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. How Cost-Plus Works (3-Step Clean Grid) */}
        <section
          id="how-it-works"
          className="scroll-mt-20 bg-white py-16 sm:py-20 border-b border-[#E2E8F0]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0369A1]">
                How It Works
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1220] text-balance">
                Straightforward pricing in three steps
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                No surprise bills at the counter, no waiting on insurance
                approvals, and no mystery markups.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F6FAFC] p-6 sm:p-7">
                <span className="font-mono text-sm font-semibold text-[#0369A1] tabular-nums">
                  01
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0B1220]">
                  01. Check Your Price
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#475569]">
                  Call, email, or bring your prescription to see our real
                  acquisition cost upfront.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F6FAFC] p-6 sm:p-7">
                <span className="font-mono text-sm font-semibold text-[#0369A1] tabular-nums">
                  02
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0B1220]">
                  02. Zero Insurance Hassle
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#475569]">
                  No surprise copays, prior authorizations, or middlemen
                  markups.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F6FAFC] p-6 sm:p-7">
                <span className="font-mono text-sm font-semibold text-[#047857] tabular-nums">
                  03
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0B1220]">
                  03. Pay Cost + Flat Fee
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#475569]">
                  Pay exact medication cost + $12 flat fee (or $5 as a VIP
                  Member).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. VIP Membership Highlight Banner (Signboard Midnight Navy + Blue Arc + Emerald) */}
        <section
          id="vip-savings"
          className="scroll-mt-20 bg-[#F6FAFC] py-14 sm:py-18 border-b border-[#E2E8F0]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-[#0B1220] p-8 sm:p-10 lg:p-12 text-white">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-3">
                    <DottedCrossEmblem
                      className="w-7 h-7 shrink-0"
                      gradientId="vip-dot-gradient"
                    />
                    <p className="text-sm font-semibold text-[#38BDF8]">
                      Fair Way VIP Membership
                    </p>
                  </div>
                  <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white text-balance">
                    Drop your dispensing fee from $12 to $5 on every fill
                  </h2>
                  <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
                    For patients and families filling monthly medications, VIP
                    Membership cuts our flat dispensing fee down to{' '}
                    <span className="font-semibold text-[#4ADE80]">$5</span>
                    —saving{' '}
                    <span className="font-semibold text-[#FBBF24]">
                      $7 per prescription
                    </span>{' '}
                    every single time you visit our Roanoke pharmacy.
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-center gap-4">
                  <div className="rounded-xl border border-white/15 bg-white/5 px-5 py-3.5 text-left lg:text-right">
                    <p className="text-xs font-medium text-[#94A3B8]">
                      VIP Member Savings
                    </p>
                    <p className="mt-1 font-mono text-2xl font-bold text-white tabular-nums">
                      $12 → <span className="text-[#4ADE80]">$5</span>{' '}
                      <span className="text-sm font-sans font-medium text-[#FBBF24]">
                        ($7 saved / fill)
                      </span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToContactWithTopic('VIP Membership')}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#4ADE80] px-6 py-3 text-sm sm:text-base font-semibold text-[#0B1220] whitespace-nowrap hover:bg-[#22C55E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Ask About VIP Membership</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <SignboardArc
                className="w-full h-3 mt-8"
                gradientId="vip-horizon-arc"
              />
            </div>
          </div>
        </section>

        {/* 6. Price List & News / Patient Resources Preview */}
        <section
          id="price-list"
          className="scroll-mt-20 bg-white py-16 sm:py-20 border-b border-[#E2E8F0]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0369A1]">
                Price Checks &amp; Resources
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1220] text-balance">
                Real acquisition quotes and local patient guides
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Card 1: Transparent Price List */}
              <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-[#F6FAFC] overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="aspect-video w-full overflow-hidden bg-[#0B1220] border-b border-[#E2E8F0]">
                    {!imageFailed ? (
                      <img
                        src={PHARMACY_IMAGE_URL}
                        alt="Fair Way Pharmacy sunlit wooden consultation counter in Roanoke"
                        referrerPolicy="no-referrer"
                        onError={() => setImageFailed(true)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-[#0B1220] text-white">
                        <FileText
                          className="w-8 h-8 mb-2 text-[#4ADE80]"
                          aria-hidden="true"
                        />
                        <p className="font-display text-sm font-semibold">
                          Fair Way Pharmacy · Roanoke, VA
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-6 sm:p-8">
                    <h3 className="font-display text-2xl font-bold text-[#0B1220]">
                      Transparent Price List
                    </h3>
                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569]">
                      Because wholesale medication acquisition costs change
                      frequently, we give every patient a live, up-to-date price
                      check instead of publishing stale estimates. Share the
                      medication name and strength—we&apos;ll confirm our exact
                      acquisition cost plus the $12 (or $5 VIP) fee before you
                      transfer.
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToContactWithTopic('Price Check')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0B1220] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#162238] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                  >
                    <span>Request Live Price Check</span>
                    <ArrowRight
                      className="w-4 h-4 shrink-0 text-[#4ADE80]"
                      aria-hidden="true"
                    />
                  </button>
                  <a
                    href="tel:5405249983"
                    className="inline-flex min-h-[44px] items-center rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1220] whitespace-nowrap hover:border-[#0284C7] transition-colors"
                  >
                    Call 540-524-9983
                  </a>
                </div>
              </div>

              {/* Card 2: News & Patient Resources */}
              <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
                    <h3 className="font-display text-2xl font-bold text-[#0B1220]">
                      News &amp; Patient Resources
                    </h3>
                    <span className="text-xs font-medium text-[#475569]">
                      Select a guide to read more
                    </span>
                  </div>

                  <div className="divide-y divide-[#E2E8F0]">
                    {RESOURCES.map((resource) => {
                      const isExpanded = expandedResourceId === resource.id;
                      return (
                        <div
                          key={resource.id}
                          className="py-5 first:pt-5 last:pb-0"
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedResourceId(
                                isExpanded ? null : resource.id
                              )
                            }
                            aria-expanded={isExpanded}
                            className="w-full text-left flex items-start justify-between gap-4 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7] rounded-lg"
                          >
                            <div>
                              <p className="text-xs font-semibold text-[#0369A1]">
                                {resource.kicker}
                              </p>
                              <h4 className="mt-1 font-display text-lg font-bold text-[#0B1220] group-hover:text-[#0369A1] transition-colors">
                                {resource.title}
                              </h4>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                                {resource.summary}
                              </p>
                            </div>
                            <ChevronDown
                              className={`w-5 h-5 shrink-0 mt-1 text-[#475569] transition-transform duration-200 ${
                                isExpanded ? 'rotate-180 text-[#0369A1]' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>

                          {isExpanded && (
                            <div className="mt-4 rounded-xl bg-[#F6FAFC] border border-[#E2E8F0] p-4 space-y-3">
                              <p className="text-sm leading-relaxed text-[#475569]">
                                {resource.details}
                              </p>
                              <button
                                type="button"
                                onClick={() =>
                                  scrollToContactWithTopic(resource.ctaTopic)
                                }
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:underline underline-offset-4"
                              >
                                <span>{resource.ctaLabel}</span>
                                <ArrowRight
                                  className="w-3.5 h-3.5"
                                  aria-hidden="true"
                                />
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. FAQ Accordion */}
        <section
          id="faq"
          className="scroll-mt-20 bg-[#F6FAFC] py-16 sm:py-20 border-b border-[#E2E8F0]"
        >
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-left sm:text-center max-w-2xl sm:mx-auto">
              <p className="text-sm font-semibold text-[#0369A1]">
                Common Questions
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1220] text-balance">
                Frequently asked questions
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                Everything you need to know about filling prescriptions at Fair
                Way Pharmacy in Roanoke.
              </p>
            </div>

            <div className="mt-10 space-y-3">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden"
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${faq.id}`}
                        className="flex w-full min-h-[56px] items-center justify-between gap-4 px-6 py-4 text-left font-display text-base sm:text-lg font-bold text-[#0B1220] hover:bg-[#F6FAFC]/70 transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#0284C7]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-5 h-5 shrink-0 text-[#475569] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#0369A1]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={`faq-panel-${faq.id}`}
                        className="px-6 pb-5 pt-1 text-sm sm:text-base leading-relaxed text-[#475569] border-t border-[#E2E8F0]/70"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 8. Contact, Hours & Inquiry Form */}
        <section
          id="contact"
          className="scroll-mt-20 bg-white py-16 sm:py-20 border-b border-[#E2E8F0]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0369A1]">
                Visit or Message Us
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1220] text-balance">
                Hours, location, and quick inquiries
              </h2>
              <p className="mt-3 text-base text-[#475569]">
                Stop by our Roanoke counter, give us a ring, or send a quick
                message for a price check or transfer question.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Column: Pharmacy Info & Hours */}
              <div className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-[#F6FAFC] p-6 sm:p-8 flex flex-col justify-between space-y-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B1220]">
                      Fair Way Pharmacy — Roanoke
                    </h3>
                    <div className="mt-4 space-y-3.5 text-sm text-[#475569]">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <MapPin
                            className="w-4 h-4 shrink-0 mt-0.5 text-[#0369A1]"
                            aria-hidden="true"
                          />
                          <span className="font-medium text-[#0B1220]">
                            2311 Sanford Ave SW, Roanoke, VA 24014
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={handleCopyAddress}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-semibold text-[#475569] hover:text-[#0369A1] hover:border-[#0284C7] transition-colors shrink-0"
                        >
                          {addressCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#047857]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <Phone
                          className="w-4 h-4 shrink-0 text-[#0369A1]"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="text-[#475569] mr-1.5">Phone:</span>
                          <a
                            href="tel:5405249983"
                            className="font-mono font-semibold text-[#0369A1] hover:underline underline-offset-2"
                          >
                            540-524-9983
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Printer
                          className="w-4 h-4 shrink-0 text-[#0369A1]"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="text-[#475569] mr-1.5">Fax:</span>
                          <span className="font-mono font-medium text-[#0B1220]">
                            833-308-3108
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Mail
                          className="w-4 h-4 shrink-0 text-[#0369A1]"
                          aria-hidden="true"
                        />
                        <div>
                          <span className="text-[#475569] mr-1.5">Email:</span>
                          <a
                            href="mailto:fairwaypharmacy@outlook.com"
                            className="font-medium text-[#0369A1] hover:underline underline-offset-2 break-all"
                          >
                            fairwaypharmacy@outlook.com
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Opening Hours */}
                  <div className="pt-6 border-t border-[#E2E8F0]">
                    <div className="flex items-center gap-2 mb-4">
                      <Clock
                        className="w-4 h-4 text-[#0369A1]"
                        aria-hidden="true"
                      />
                      <h4 className="font-display text-base font-bold text-[#0B1220]">
                        Opening Hours
                      </h4>
                    </div>

                    <dl className="space-y-3 text-sm">
                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-[#475569]">Mon, Tue, Thu, Fri</dt>
                        <dd className="font-mono font-medium text-[#0B1220] tabular-nums">
                          10:00 AM – 6:00 PM
                        </dd>
                      </div>

                      <div className="rounded-xl border border-[#10B981]/30 bg-[#ECFDF5] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <dt className="font-semibold text-[#047857]">
                            Wednesday
                          </dt>
                          <dd className="text-xs font-medium text-[#059669]">
                            Extended evening hours
                          </dd>
                        </div>
                        <dd className="font-mono font-bold text-[#047857] tabular-nums">
                          10:00 AM – 8:00 PM
                        </dd>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <dt className="text-[#475569]">Saturday &amp; Sunday</dt>
                        <dd className="font-medium text-[#475569]">Closed</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>

              {/* Right Column: Contact Form */}
              <div className="lg:col-span-7 rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8">
                {contactSubmitted ? (
                  <div
                    role="status"
                    className="h-full flex flex-col justify-center items-start space-y-4 py-8"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#047857]">
                      <Check className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#0B1220]">
                      Thanks for submitting! Note: This is a design preview.
                    </h3>
                    <p className="text-sm sm:text-base text-[#475569] max-w-lg leading-relaxed">
                      In this website mockup, form submissions stay right here
                      in your browser. For an immediate price check or transfer,
                      please call us directly at{' '}
                      <a
                        href="tel:5405249983"
                        className="font-semibold text-[#0369A1] underline underline-offset-2"
                      >
                        540-524-9983
                      </a>{' '}
                      or email{' '}
                      <a
                        href="mailto:fairwaypharmacy@outlook.com"
                        className="font-semibold text-[#0369A1] underline underline-offset-2"
                      >
                        fairwaypharmacy@outlook.com
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={handleResetContact}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-[#CBD5E1] bg-[#F6FAFC] px-5 py-2.5 text-sm font-semibold text-[#0B1220] hover:border-[#0284C7] transition-colors"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleContactSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#0B1220]">
                        Send a Message
                      </h3>
                      <p className="mt-1 text-sm text-[#475569]">
                        Ask about a medication price check, VIP membership, or
                        transferring your prescriptions.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-semibold text-[#0B1220] mb-1.5"
                        >
                          Name
                        </label>
                        <input
                          ref={contactNameInputRef}
                          id="contact-name"
                          type="text"
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Your full name"
                          required
                          className="w-full min-h-[44px] rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-method"
                          className="block text-sm font-semibold text-[#0B1220] mb-1.5"
                        >
                          Email or Phone
                        </label>
                        <input
                          id="contact-method"
                          type="text"
                          value={contactMethod}
                          onChange={(e) => setContactMethod(e.target.value)}
                          placeholder="name@example.com or 540-555-0199"
                          required
                          className="w-full min-h-[44px] rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-sm font-semibold text-[#0B1220] mb-1.5"
                      >
                        Topic
                      </label>
                      <select
                        id="contact-topic"
                        value={contactTopic}
                        onChange={(e) =>
                          setContactTopic(e.target.value as ContactTopic)
                        }
                        className="w-full min-h-[44px] rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1220] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                      >
                        <option value="Price Check">Price Check</option>
                        <option value="VIP Membership">VIP Membership</option>
                        <option value="Prescription Transfer">
                          Prescription Transfer
                        </option>
                        <option value="General Question">
                          General Question
                        </option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-semibold text-[#0B1220] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="How can our pharmacy team help you?"
                        required
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#0284C7] focus:outline-none focus:ring-2 focus:ring-[#0284C7]/15"
                      />
                      <p className="mt-2 text-xs font-medium text-[#475569]">
                        Do not enter sensitive medical information.
                      </p>
                    </div>

                    {contactError && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                      >
                        {contactError}
                      </p>
                    )}

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#0B1220] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#162238] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                      >
                        <span>Submit Inquiry</span>
                        <ArrowRight
                          className="w-4 h-4 shrink-0 text-[#4ADE80]"
                          aria-hidden="true"
                        />
                      </button>

                      <span className="text-xs text-[#475569]">
                        Or call{' '}
                        <a
                          href="tel:5405249983"
                          className="font-semibold text-[#0369A1] hover:underline"
                        >
                          540-524-9983
                        </a>
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 9. Signboard-Matched Footer */}
      <footer className="bg-[#0B1220] text-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            {/* Brand & Local Address */}
            <div className="md:col-span-4 space-y-4">
              <a href="#top" aria-label="Fair Way Pharmacy Top">
                <BrandLockup variant="dark" emblemId="footer-dot-gradient" />
              </a>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">
                Roanoke&apos;s Own Cost-Plus Pharmacy. Insurance-free,
                hassle-free, 100% transparent prescription pricing.
              </p>
              <div className="text-sm text-[#94A3B8] space-y-1">
                <p>2311 Sanford Ave SW, Roanoke, VA 24014</p>
                <p>
                  Phone:{' '}
                  <a
                    href="tel:5405249983"
                    className="font-mono text-[#38BDF8] hover:underline"
                  >
                    540-524-9983
                  </a>{' '}
                  · Fax: <span className="font-mono">833-308-3108</span>
                </p>
                <p>
                  Email:{' '}
                  <a
                    href="mailto:fairwaypharmacy@outlook.com"
                    className="text-[#4ADE80] hover:underline"
                  >
                    fairwaypharmacy@outlook.com
                  </a>
                </p>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-3">
              <h3 className="font-display text-sm font-bold text-white">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                <li>
                  <a
                    href="#how-it-works"
                    className="hover:text-[#4ADE80] transition-colors"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#vip-savings"
                    className="hover:text-[#4ADE80] transition-colors"
                  >
                    VIP Savings
                  </a>
                </li>
                <li>
                  <a
                    href="#price-list"
                    className="hover:text-[#4ADE80] transition-colors"
                  >
                    Price List
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="hover:text-[#4ADE80] transition-colors"
                  >
                    FAQ
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-[#4ADE80] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter Signup & Social */}
            <div className="md:col-span-5 space-y-4">
              <h3 className="font-display text-sm font-bold text-white">
                Stay Updated
              </h3>
              <p className="text-sm text-[#94A3B8]">
                Receive occasional news about Fair Way Pharmacy hours, VIP
                membership updates, and Roanoke community health notes.
              </p>

              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <label htmlFor="footer-newsletter" className="sr-only">
                  Email address for newsletter
                </label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 min-h-[44px] rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-white placeholder:text-[#94A3B8] focus:border-[#38BDF8] focus:outline-none focus:ring-2 focus:ring-[#38BDF8]/20"
                />
                <button
                  type="submit"
                  className="min-h-[44px] rounded-xl bg-[#4ADE80] px-5 py-2.5 text-sm font-semibold text-[#0B1220] whitespace-nowrap hover:bg-[#22C55E] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Subscribe
                </button>
              </form>
              {newsletterError && (
                <p className="text-xs font-medium text-red-400">
                  {newsletterError}
                </p>
              )}

              <div className="pt-2">
                <a
                  href="#facebook-placeholder"
                  onClick={(e) => {
                    e.preventDefault();
                    showToast(
                      'Facebook page link placeholder for Fair Way Pharmacy.'
                    );
                  }}
                  aria-label="Fair Way Pharmacy on Facebook"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:border-[#38BDF8]/50 hover:text-[#38BDF8] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-4 h-4 text-[#38BDF8]"
                    aria-hidden="true"
                  >
                    <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.5l.5-3H13v-1.5c0-.28.22-.5.5-.5Z" />
                  </svg>
                  <span>Follow on Facebook</span>
                </a>
              </div>
            </div>
          </div>

          <SignboardArc
            className="w-full h-2.5 mt-6"
            gradientId="footer-horizon-arc"
          />

          <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <p>© 2026 Fair Way Pharmacy. All rights reserved.</p>
            <p>Roanoke, Virginia · Insurance-Free Cost-Plus Pharmacy</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
