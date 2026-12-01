import { useState } from 'react';

interface GovernanceFieldCanvasProps {
  theme?: 'dark' | 'light';
  className?: string;
}

interface TraceCase {
  id: string;
  actor: string;
  action: string;
  shadowStatus: string;
  shadowDetail: string;
  governedStatus: string;
  governedDetail: string;
  retentionNote: string;
}

const TRACE_CASES: TraceCase[] = [
  {
    id: 'EV.01',
    actor: 'Employee Prompt',
    action: 'Jailbreak & prompt injection payload',
    shadowStatus: 'Unchecked',
    shadowDetail: 'Reaches external model directly with zero inspection.',
    governedStatus: 'Blocked',
    governedDetail: 'Intercepted at prompt policy pass before leaving enterprise perimeter.',
    retentionNote: 'Immutable row written · 2-yr API retention · Fail-closed',
  },
  {
    id: 'EV.02',
    actor: 'Tenant Connector',
    action: 'Cross-tenant customer data read',
    shadowStatus: 'Unscoped',
    shadowDetail: 'Sensitive records move across systems with no audit trail.',
    governedStatus: 'Denied',
    governedDetail: 'Data access policy blocks unauthorized tenant source immediately.',
    retentionNote: 'Access denial logged · Disconnection revokes read instantly',
  },
  {
    id: 'EV.03',
    actor: 'Automated Agent',
    action: 'Bulk external transfer (420 records)',
    shadowStatus: 'Executed',
    shadowDetail: 'Agent runs automated workflow outside IT controls.',
    governedStatus: 'Paused',
    governedDetail: 'High-risk bulk action held at execution gate for human sign-off.',
    retentionNote: 'Approval workflow triggered · Routed to supervisor queue',
  },
  {
    id: 'EV.04',
    actor: 'Legal Analyst',
    action: 'Contract review on approved LLM',
    shadowStatus: 'Untracked',
    shadowDetail: 'No record of model version, prompt policy, or user role.',
    governedStatus: 'Verified',
    governedDetail: 'Role, sensitivity, and cost policy verified at central chokepoint.',
    retentionNote: 'Evidence-grade artifact persisted · Queryable via Audit API',
  },
];

export function GovernanceFieldCanvas({ className = '' }: GovernanceFieldCanvasProps) {
  const [governed, setGoverned] = useState(true);
  const [selectedId, setSelectedId] = useState<string>('EV.03');

  const activeCase = TRACE_CASES.find((c) => c.id === selectedId) ?? TRACE_CASES[0];

  return (
    <div
      className={`flex h-full w-full flex-col justify-between border border-(--c-rule-strong) bg-(--c-plate) p-5 md:p-7 ${className}`}
    >
      {/* Top Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-(--c-rule) pb-4">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={`block size-[7px] ${governed ? 'bg-[#bccf3f]' : 'bg-(--c-subtle)'}`}
          />
          <span className="font-mono text-[11px] font-medium tracking-label text-(--c-fg) uppercase">
            {governed ? 'Chokepoint Active' : 'Unmanaged Traffic'}
          </span>
        </div>

        <div className="inline-flex border border-(--c-rule-strong) bg-(--c-bg) p-0.5">
          <button
            type="button"
            onClick={() => {
              setGoverned(false);
            }}
            className={`px-3 py-1.5 font-mono text-[11px] tracking-label uppercase transition-colors ${
              !governed
                ? 'bg-(--c-fg) text-(--c-bg)'
                : 'text-(--c-muted) hover:text-(--c-fg)'
            }`}
          >
            Shadow AI
          </button>
          <button
            type="button"
            onClick={() => {
              setGoverned(true);
            }}
            className={`px-3 py-1.5 font-mono text-[11px] tracking-label uppercase transition-colors ${
              governed
                ? 'bg-[#bccf3f] text-[#0a0a0b] font-semibold'
                : 'text-(--c-muted) hover:text-(--c-fg)'
            }`}
          >
            With Ritvam
          </button>
        </div>
      </div>

      {/* Interactive Trace Rows */}
      <ol className="my-auto divide-y divide-(--c-rule) py-3">
        {TRACE_CASES.map((item) => {
          const isSelected = item.id === selectedId;
          const status = governed ? item.governedStatus : item.shadowStatus;

          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                }}
                className={`grid w-full grid-cols-[3rem_1fr_auto] items-baseline gap-3 px-2.5 py-3.5 text-left transition-colors ${
                  isSelected ? 'bg-(--c-bg)' : 'hover:bg-(--c-bg)/60'
                }`}
              >
                <span className="font-mono text-xs text-(--c-subtle) tabular-nums">
                  {item.id}
                </span>

                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-(--c-fg)">
                    {item.action}
                  </span>
                  <span className="mt-0.5 block text-xs text-(--c-subtle)">{item.actor}</span>
                </span>

                <span
                  className={`font-mono text-[11px] font-semibold tracking-label uppercase ${
                    governed ? 'text-(--c-signal-ink)' : 'text-(--c-subtle)'
                  }`}
                >
                  {status}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Bottom Selected Event Inspection */}
      <div className="border-t border-(--c-rule) pt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-mono text-[11px] tracking-label text-(--c-subtle) uppercase tabular-nums">
            {activeCase.id} · {activeCase.actor}
          </span>
          <span className="font-mono text-[11px] text-(--c-signal-ink)">
            {governed ? activeCase.retentionNote : 'No audit record written'}
          </span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-(--c-body)">
          {governed ? activeCase.governedDetail : activeCase.shadowDetail}
        </p>
      </div>
    </div>
  );
}
