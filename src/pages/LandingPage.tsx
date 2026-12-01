import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Moon, Plus, Sun } from 'lucide-react';
import {
  DESIGN_PRINCIPLES,
  FAQS,
  GOVERNANCE_CAPABILITIES,
  SHADOW_AI_SIGNALS,
} from '../data/ritvamData';
import { GovernanceSlitCanvas } from '../components/GovernanceSlitCanvas';
import { GovernanceFieldCanvas } from '../components/GovernanceFieldCanvas';

interface LandingPageProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onScrollTo: (id: string) => void;
  accessMode: 'waitlist' | 'demo';
  onChangeAccessMode: (mode: 'waitlist' | 'demo') => void;
}

export function LandingPage({
  theme,
  onToggleTheme,
  onScrollTo,
  accessMode,
  onChangeAccessMode,
}: LandingPageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [heroScroll, setHeroScroll] = useState(0);
  const [activeCapability, setActiveCapability] = useState<string>('01');
  const [openFaq, setOpenFaq] = useState<string>('Q.01');

  const APP_OPTIONS = [
    'Sutra (Intelligence)',
    'MIRA (Inference)',
    'AI Workforce',
    'Ritvam (Governance)',
  ];

  // Enterprise Lead Capture Form State
  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [selectedApps, setSelectedApps] = useState<string[]>(['Ritvam (Governance)']);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [demoMessage, setDemoMessage] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleApp = (app: string) => {
    setSelectedApps((prev) =>
      prev.includes(app) ? prev.filter((item) => item !== app) : [...prev, app]
    );
  };

  useEffect(() => {
    const onScroll = () => {
      const el = heroRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      setHeroScroll(Math.max(0, Math.min(1, -rect.top / scrollable)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !workEmail.trim() || !workEmail.includes('@')) {
      setFormError('Please provide your name and a valid work email address.');
      return;
    }
    if (accessMode === 'waitlist' && selectedApps.length === 0) {
      setFormError("Please select at least one app you're interested in.");
      return;
    }
    if (accessMode === 'demo' && !phoneNumber.trim()) {
      setFormError('Please provide your phone number.');
      return;
    }
    if (accessMode === 'demo' && !demoMessage.trim()) {
      setFormError('Please enter your message.');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="surface-primary transition-colors duration-300">
      {/* 1. HERO SECTION */}
      <section
        id="hero"
        ref={heroRef}
        aria-labelledby="hero-title"
        className="relative h-[135svh] bg-(--c-bg) transition-colors duration-300"
      >
        <div className="sticky top-0 h-svh min-h-[38rem] overflow-hidden bg-(--c-bg)">
          <div className="absolute inset-0">
            <GovernanceSlitCanvas theme={theme} scrollProgress={heroScroll} />
          </div>

          <div className="relative z-10 grid h-full grid-cols-1 grid-rows-[auto_1fr_auto] px-gutter pt-[clamp(5rem,11vh,7rem)] pb-6 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
            {/* Top Quiet Metadata Strip */}
            <div className="relative col-span-full pb-3">
              <div className="grid grid-cols-2 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
                <p className="text-[11px] font-medium tracking-label text-(--c-muted) uppercase md:col-span-4 md:text-xs">
                  Governance <span className="mx-1.5 text-(--c-subtle)">/</span> Beta
                </p>
                <p className="hidden text-right text-[11px] font-medium tracking-label text-(--c-muted) uppercase md:col-span-6 md:col-start-7 md:block md:text-xs">
                  THQ.Digital Control Plane
                </p>
              </div>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 block h-px bg-(--c-rule-strong)" />
            </div>

            {/* Hero Main Content */}
            <div className="col-span-full flex flex-col justify-center py-6 md:grid md:grid-cols-12 md:items-end md:gap-x-[calc(var(--gutter)*1.2)]">
              <div className="md:col-span-8">
                <h1
                  id="hero-title"
                  className="text-[clamp(2.9rem,11vw,4.8rem)] leading-[0.94] font-medium tracking-[-0.048em] text-(--c-fg) text-balance md:text-[clamp(3.6rem,7.8vw,8.4rem)]"
                >
                  <span className="block">AI Governance</span>
                  <span className="block font-light text-(--c-muted)">
                    Without Bottlenecks
                    <span
                      aria-hidden="true"
                      className="ml-[0.06em] inline-block size-[0.14em] bg-[#bccf3f] align-baseline"
                    />
                  </span>
                </h1>
              </div>

              <div className="mt-8 md:col-span-4 md:mt-0 md:pb-2">
                <p className="text-base leading-relaxed text-(--c-body)">
                  Ritvam is THQ.Digital&apos;s governance plane — centralised control over every AI
                  agent, model call, and automated action in your enterprise, with the audit trail
                  to prove it.
                </p>
                <p className="mt-3 font-mono text-xs text-(--c-subtle)">
                  Built for BFSI, legal, and regulated buyers.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    data-cursor="Join"
                    onClick={() => {
                      onChangeAccessMode('waitlist');
                      onScrollTo('access');
                    }}
                    className="inline-flex min-h-[44px] items-center gap-2 border border-(--c-fg) bg-(--c-fg) px-5 py-2.5 text-xs font-semibold tracking-label text-(--c-bg) uppercase transition-colors hover:border-[#bccf3f] hover:bg-[#bccf3f] hover:text-[#0a0a0b]"
                  >
                    <span>Join Waiting List</span>
                  </button>

                  <button
                    type="button"
                    data-cursor="Demo"
                    onClick={() => {
                      onChangeAccessMode('demo');
                      onScrollTo('access');
                    }}
                    className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold tracking-label text-(--c-fg) uppercase"
                  >
                    <span className="editorial-underline">Request Demo</span>
                    <ArrowRight
                      className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-(--c-signal-ink)"
                      strokeWidth={1.5}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Utility Row (Theme Toggle + Scroll) */}
            <div className="relative col-span-full flex items-center justify-between pt-3 md:grid md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 block h-px bg-(--c-rule-strong)" />

              <div className="flex items-center gap-3 md:col-span-4">
                <span aria-hidden="true" className="relative block h-5 w-px overflow-hidden bg-(--c-rule-strong)">
                  <span className="animate-drip absolute inset-x-0 top-0 h-1.5 bg-[#bccf3f]" />
                </span>
                <span className="text-[11px] tracking-label text-(--c-subtle) uppercase">Scroll</span>
                <span aria-hidden="true" className="ml-1 block size-[7px] bg-[#bccf3f]" />
              </div>

              <div className="flex items-center justify-end gap-5 md:col-span-8">
                {/* Light / Dark Mode Switch */}
                <button
                  type="button"
                  onClick={onToggleTheme}
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                  className="inline-flex min-h-[36px] items-center gap-2 text-[11px] font-medium tracking-label text-(--c-fg) uppercase transition-colors hover:text-(--c-signal-ink)"
                >
                  {theme === 'dark' ? (
                    <Sun className="size-3.5" strokeWidth={1.5} />
                  ) : (
                    <Moon className="size-3.5" strokeWidth={1.5} />
                  )}
                  <span>{theme === 'dark' ? 'Light mode' : 'Dark mode'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CONTROL AT THE CENTRE + 8 GOVERNANCE CAPABILITIES */}
      <section
        id="control"
        aria-labelledby="control-title"
        className="border-t border-(--c-rule) bg-(--c-bg) px-gutter py-[clamp(5rem,13vh,9rem)]"
      >
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:items-end md:gap-x-[calc(var(--gutter)*1.2)]">
          <div className="md:col-span-7">
            <p className="text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
              Control at the Centre
            </p>
            <h2
              id="control-title"
              className="mt-4 text-[clamp(2.3rem,5.4vw,4.4rem)] leading-[0.98] font-medium tracking-[-0.045em] text-(--c-fg) text-balance"
            >
              Set guardrails once.{' '}
              <span className="font-light text-(--c-muted)">Enforce everywhere.</span>
            </h2>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <p className="text-base leading-relaxed text-(--c-body)">
              Ritvam sits at the enforcement layer — not as a suggestion that agents can ignore,
              but as a mandatory chokepoint in front of every LLM call. Every policy, every audit
              log, one place.
            </p>

            <div className="mt-6 border-t border-(--c-rule) pt-4">
              <p className="text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
                Enforcement Guarantee
              </p>
              <p className="mt-2 text-sm leading-relaxed text-(--c-muted)">
                Policy routing, injection blocking, tenant data revocation, and immutable event
                capture execute in sequence before any model sees enterprise context.
              </p>
            </div>
          </div>
        </div>

        {/* 8 Core Capabilities in Sandra Bamboo Editorial Index Rows */}
        <div className="mt-[clamp(4.5rem,11vh,7.5rem)]">
          <div className="flex items-baseline justify-between pb-4">
            <h3 className="text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
              Enforcement Controls
            </h3>
            <span className="font-mono text-[11px] text-(--c-subtle) tabular-nums">
              08 capabilities
            </span>
          </div>

          <ol className="border-t border-(--c-rule)">
            {GOVERNANCE_CAPABILITIES.map((cap) => {
              const isSelected = activeCapability === cap.index;
              return (
                <li key={cap.index} className="border-b border-(--c-rule)">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCapability(cap.index);
                    }}
                    className="group grid w-full grid-cols-[2.25rem_1fr] items-baseline gap-x-4 gap-y-2 py-5 text-left transition-colors md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]"
                  >
                    <span className="flex items-center gap-2 font-mono text-xs text-(--c-subtle) tabular-nums md:col-span-1">
                      <span>{cap.index}</span>
                      {isSelected && (
                        <span aria-hidden="true" className="inline-block size-[6px] bg-[#bccf3f]" />
                      )}
                    </span>

                    <span className="text-[clamp(1.25rem,2.4vw,1.9rem)] leading-tight font-medium tracking-[-0.03em] text-(--c-fg) transition-transform duration-300 group-hover:translate-x-1 md:col-span-4">
                      {cap.title}
                    </span>

                    <span className="col-start-2 text-sm leading-relaxed text-(--c-body) md:col-span-5 md:col-start-auto">
                      {cap.description}
                    </span>

                    <span className="col-start-2 font-mono text-[11px] tracking-label text-(--c-signal-ink) uppercase md:col-span-2 md:col-start-auto md:text-right">
                      {cap.enforcementMode}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 3. DESIGN PRINCIPLES — INVERTED POLARITY BAND */}
      <section
        id="principles"
        aria-labelledby="principles-title"
        className="surface-inverted px-gutter py-[clamp(5rem,14vh,9rem)] transition-colors duration-300"
      >
        <div className="grid grid-cols-1 gap-y-8 border-b border-(--c-rule) pb-12 md:grid-cols-12 md:items-end md:gap-x-[calc(var(--gutter)*1.2)]">
          <div className="md:col-span-8">
            <p className="text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
              Design Principles
            </p>
            <h2
              id="principles-title"
              className="mt-4 text-[clamp(2.4rem,6vw,5.2rem)] leading-[0.96] font-medium tracking-[-0.048em] text-(--c-fg) text-balance"
            >
              Governance that holds up{' '}
              <span className="font-light text-(--c-muted)">
                under a buyer&apos;s security review.
              </span>
            </h2>
          </div>

          <p className="text-base leading-relaxed text-(--c-body) md:col-span-4">
            These are not aspirational statements. They are the architectural constraints that make
            Ritvam credible to a CISO.
          </p>
        </div>

        <ol className="divide-y divide-(--c-rule) border-b border-(--c-rule)">
          {DESIGN_PRINCIPLES.map((item) => (
            <li
              key={item.code}
              className="grid grid-cols-1 gap-y-4 py-8 md:grid-cols-12 md:items-baseline md:gap-x-[calc(var(--gutter)*1.2)] md:py-10"
            >
              <span className="font-mono text-2xl font-medium tracking-tight text-(--c-signal-ink) tabular-nums md:col-span-2 md:text-3xl">
                {item.code}
              </span>

              <h3 className="text-[clamp(1.5rem,3vw,2.4rem)] leading-tight font-medium tracking-[-0.035em] text-(--c-fg) md:col-span-4">
                {item.title}
              </h3>

              <div className="space-y-2 md:col-span-6">
                <p className="text-base font-medium leading-relaxed text-(--c-fg)">
                  {item.summary}
                </p>
                <p className="text-sm leading-relaxed text-(--c-muted)">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. THE PROBLEM: SHADOW AI */}
      <section
        id="shadow-ai"
        aria-labelledby="shadow-title"
        className="bg-(--c-bg) px-gutter py-[clamp(5rem,14vh,9rem)]"
      >
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-12 md:items-stretch md:gap-x-[calc(var(--gutter)*1.2)]">
          <div className="flex flex-col justify-between gap-y-10 md:col-span-5">
            <div>
              <p className="text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
                The Problem
              </p>
              <h2
                id="shadow-title"
                className="mt-4 text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[0.96] font-medium tracking-[-0.045em] text-(--c-fg) text-balance"
              >
                Shadow AI is already{' '}
                <span className="font-light text-(--c-muted)">inside your enterprise.</span>
              </h2>

              <ul className="mt-8 divide-y divide-(--c-rule) border-t border-b border-(--c-rule)">
                {SHADOW_AI_SIGNALS.map((signal) => (
                  <li key={signal} className="flex items-baseline gap-3 py-4 text-base text-(--c-body)">
                    <span aria-hidden="true" className="size-[6px] shrink-0 bg-[#bccf3f]" />
                    <span>{signal}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-base font-medium text-(--c-fg)">
                Ritvam restores governance without slowing innovation.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => {
                    onChangeAccessMode('demo');
                    onScrollTo('access');
                  }}
                  className="group inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold tracking-label text-(--c-fg) uppercase"
                >
                  <span className="editorial-underline">Secure your AI</span>
                  <ArrowRight
                    className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-(--c-signal-ink)"
                    strokeWidth={1.5}
                  />
                </button>
              </div>
            </div>
          </div>

          <figure className="md:col-span-7 md:col-start-6">
            <div className="min-h-[25rem] w-full md:aspect-[4/3]">
              <GovernanceFieldCanvas theme={theme} />
            </div>
          </figure>
        </div>
      </section>

      {/* 5. JOIN WAITING LIST / REQUEST DEMO CONVERSION */}
      <section
        id="access"
        aria-labelledby="access-title"
        className="border-t border-(--c-rule) bg-(--c-bg) px-gutter py-[clamp(5rem,13vh,8.5rem)]"
      >
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
          <div className="md:col-span-5">
            <p className="text-[11px] font-semibold tracking-label text-(--c-signal-ink) uppercase">
              Governance Beta
            </p>
            <h2
              id="access-title"
              className="mt-4 text-[clamp(2.2rem,4.8vw,3.8rem)] leading-[0.98] font-medium tracking-[-0.045em] text-(--c-fg) text-balance"
            >
              Govern every model, agent, and workflow{' '}
              <span className="font-light text-(--c-muted)">from one control plane.</span>
            </h2>
            <p className="mt-5 max-w-[40ch] text-base leading-relaxed text-(--c-body)">
              Join the beta to gain early visibility and control over your enterprise AI ecosystem.
            </p>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            {/* Mode Switcher */}
            <div className="inline-flex border border-(--c-rule-strong) p-1">
              <button
                type="button"
                onClick={() => {
                  onChangeAccessMode('waitlist');
                  setSubmitted(false);
                  setFormError('');
                }}
                className={`px-4 py-2 text-xs font-semibold tracking-label uppercase transition-colors ${
                  accessMode === 'waitlist'
                    ? 'bg-(--c-fg) text-(--c-bg)'
                    : 'text-(--c-muted) hover:text-(--c-fg)'
                }`}
              >
                Join Waiting List
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeAccessMode('demo');
                  setSubmitted(false);
                  setFormError('');
                }}
                className={`px-4 py-2 text-xs font-semibold tracking-label uppercase transition-colors ${
                  accessMode === 'demo'
                    ? 'bg-(--c-fg) text-(--c-bg)'
                    : 'text-(--c-muted) hover:text-(--c-fg)'
                }`}
              >
                Request Demo
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 border border-(--c-rule-strong) bg-(--c-plate) p-8">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden="true" className="size-[7px] bg-[#bccf3f]" />
                  <p className="text-xs font-semibold tracking-label text-(--c-signal-ink) uppercase">
                    {accessMode === 'waitlist' ? 'Added to Beta Waitlist' : 'Demo Request Received'}
                  </p>
                </div>
                <p className="mt-4 text-xl font-medium tracking-tight text-(--c-fg)">
                  Thank you, {fullName}.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-(--c-body)">
                  {accessMode === 'waitlist' ? (
                    <>
                      THQ.Digital will reach out to <span className="font-medium">{workEmail}</span>
                      {organizationName.trim() ? ` (${organizationName.trim()})` : ''} regarding{' '}
                      <span className="font-medium">{selectedApps.join(', ')}</span>.
                    </>
                  ) : (
                    <>
                      THQ.Digital will contact <span className="font-medium">{workEmail}</span>
                      {phoneNumber.trim() ? ` or ${phoneNumber.trim()}` : ''}
                      {organizationName.trim() ? ` (${organizationName.trim()})` : ''} to schedule
                      your demo.
                    </>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFullName('');
                    setWorkEmail('');
                    setOrganizationName('');
                    setSelectedApps(['Ritvam (Governance)']);
                    setPhoneNumber('');
                    setDemoMessage('');
                  }}
                  className="mt-6 border-b border-(--c-rule-strong) pb-1 text-xs font-semibold tracking-label text-(--c-fg) uppercase hover:border-(--c-fg)"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lead-name"
                      className="block text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase"
                    >
                      01 Name
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full border-b border-(--c-rule-strong) bg-transparent py-2.5 text-base text-(--c-fg) placeholder:text-(--c-subtle) focus:border-[#bccf3f] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lead-email"
                      className="block text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase"
                    >
                      02 Work Email
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      required
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="name@enterprise.com"
                      className="mt-2 w-full border-b border-(--c-rule-strong) bg-transparent py-2.5 text-base text-(--c-fg) placeholder:text-(--c-subtle) focus:border-[#bccf3f] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-org"
                    className="block text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase"
                  >
                    03 Organization Name
                  </label>
                  <input
                    id="lead-org"
                    type="text"
                    value={organizationName}
                    onChange={(e) => setOrganizationName(e.target.value)}
                    placeholder="Your organization name"
                    className="mt-2 w-full border-b border-(--c-rule-strong) bg-transparent py-2.5 text-base text-(--c-fg) placeholder:text-(--c-subtle) focus:border-[#bccf3f] focus:outline-none"
                  />
                </div>

                {accessMode === 'waitlist' ? (
                  <div>
                    <span className="block text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
                      04 Apps you&apos;re interested in *
                    </span>
                    <div
                      role="group"
                      aria-label="Apps you're interested in"
                      className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                    >
                      {APP_OPTIONS.map((app) => {
                        const checked = selectedApps.includes(app);
                        return (
                          <button
                            key={app}
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => toggleApp(app)}
                            className={`flex min-h-[44px] items-center gap-3 border px-3.5 py-2.5 text-left text-sm transition-colors ${
                              checked
                                ? 'border-(--c-fg) bg-(--c-plate) text-(--c-fg)'
                                : 'border-(--c-rule-strong) text-(--c-muted) hover:border-(--c-fg) hover:text-(--c-fg)'
                            }`}
                          >
                            <span
                              aria-hidden="true"
                              className={`flex size-4 shrink-0 items-center justify-center border transition-colors ${
                                checked
                                  ? 'border-[#bccf3f] bg-[#bccf3f] text-[#0a0a0b]'
                                  : 'border-(--c-subtle)'
                              }`}
                            >
                              {checked && <Check className="size-3" strokeWidth={2.5} />}
                            </span>
                            <span className="font-medium">{app}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <label
                        htmlFor="lead-phone"
                        className="block text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase"
                      >
                        04 Phone Number
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="+1 (555) 000-0000"
                        className="mt-2 w-full border-b border-(--c-rule-strong) bg-transparent py-2.5 text-base text-(--c-fg) placeholder:text-(--c-subtle) focus:border-[#bccf3f] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="lead-message"
                        className="block text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase"
                      >
                        05 Your Message
                      </label>
                      <textarea
                        id="lead-message"
                        rows={4}
                        required
                        value={demoMessage}
                        onChange={(e) => setDemoMessage(e.target.value)}
                        placeholder="Tell us about your AI governance requirements"
                        className="mt-2 w-full resize-y border-b border-(--c-rule-strong) bg-transparent py-2.5 text-base text-(--c-fg) placeholder:text-(--c-subtle) focus:border-[#bccf3f] focus:outline-none"
                      />
                    </div>
                  </>
                )}

                {formError && (
                  <p role="alert" className="text-xs font-medium text-(--c-signal-ink)">
                    {formError}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 border border-(--c-fg) bg-(--c-fg) px-6 py-2.5 text-xs font-semibold tracking-label text-(--c-bg) uppercase transition-colors hover:border-[#bccf3f] hover:bg-[#bccf3f] hover:text-[#0a0a0b]"
                  >
                    <span>
                      {accessMode === 'waitlist' ? 'Join Waiting List' : 'Request Demo'}
                    </span>
                    <ArrowRight className="size-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 6. FREQUENTLY ASKED QUESTIONS */}
      <section
        id="faq"
        aria-labelledby="faq-title"
        className="border-t border-(--c-rule) bg-(--c-bg) px-gutter py-[clamp(5rem,13vh,8.5rem)]"
      >
        <div className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-[calc(var(--gutter)*1.2)]">
          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
              FAQs
            </p>
            <h2
              id="faq-title"
              className="mt-4 text-[clamp(2rem,4.2vw,3.2rem)] leading-[1.04] font-medium tracking-[-0.04em] text-(--c-fg) text-balance"
            >
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-(--c-muted)">
              Everything you need to know about the THQ.Digital platform.
            </p>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            <ol className="border-t border-(--c-rule)">
              {FAQS.map((item) => {
                const isOpen = openFaq === item.index;
                return (
                  <li key={item.index} className="border-b border-(--c-rule)">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        setOpenFaq((prev) => (prev === item.index ? '' : item.index));
                      }}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-(--c-subtle) tabular-nums">
                          {item.index}
                        </span>
                        <span className="text-lg font-medium tracking-tight text-(--c-fg)">
                          {item.question}
                        </span>
                      </span>
                      <Plus
                        className={`size-4 shrink-0 text-(--c-subtle) transition-transform duration-300 ${
                          isOpen ? 'rotate-45 text-(--c-signal-ink)' : 'rotate-0'
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>

                    {isOpen && (
                      <div className="pb-6 pl-10 text-sm leading-relaxed text-(--c-body)">
                        {item.answer}
                      </div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
