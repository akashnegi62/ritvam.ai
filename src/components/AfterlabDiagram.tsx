import { useState } from 'react';
import { AFTERLAB_PARTS, type AfterlabPart } from '../data/siteData';

export function AfterlabDiagram() {
  const [selectedId, setSelectedId] = useState<AfterlabPart['id'] | null>(null);

  const selectedPart = AFTERLAB_PARTS.find((p) => p.id === selectedId) ?? null;

  const isHighlighted = (partId: AfterlabPart['id']) => {
    if (!selectedPart) return true;
    if (selectedPart.id === partId) return true;
    return selectedPart.connectedTo.includes(partId);
  };

  const handleSelect = (id: AfterlabPart['id']) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const edgeActive = (from: AfterlabPart['id'], to: AfterlabPart['id']) => {
    if (!selectedPart) return true;
    return (
      (selectedPart.id === from && selectedPart.connectedTo.includes(to)) ||
      (selectedPart.id === to && selectedPart.connectedTo.includes(from))
    );
  };

  return (
    <div className="relative">
      {/* Vertical interactive spine matching Sandra Bamboo Afterlab layout */}
      <div className="relative border-l border-[#38383b] pl-6 md:pl-8">
        <ol className="space-y-2">
          {AFTERLAB_PARTS.map((part, idx) => {
            const active = selectedId === part.id;
            const visible = isHighlighted(part.id);

            return (
              <li key={part.id} className="relative">
                {/* Node marker on spine */}
                <span
                  aria-hidden="true"
                  className={`absolute top-3 -left-[29px] md:-left-[37px] flex items-center justify-center transition-colors duration-300 ${
                    part.id === 'agent' ? 'size-[21px] border bg-[#121213]' : 'size-[9px]'
                  } ${
                    active
                      ? 'border-[#bccf3f]'
                      : visible
                        ? 'border-[#838387]'
                        : 'border-[#38383b]'
                  }`}
                >
                  <span
                    className={`block size-[7px] transition-colors duration-300 ${
                      active
                        ? 'bg-[#bccf3f]'
                        : visible
                          ? 'bg-[#efeee8]'
                          : 'bg-[#38383b]'
                    }`}
                  />
                </span>

                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelect(part.id)}
                  className={`group w-full border border-transparent py-2.5 px-3 -mx-3 text-left transition-all duration-300 ${
                    active
                      ? 'border-[#38383b] bg-[#1a1a1c]'
                      : 'hover:border-[#252527] hover:bg-[#1a1a1c]/50'
                  } ${visible ? 'opacity-100' : 'opacity-40'}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-label text-[#a9a8a3] uppercase">
                      {part.kicker}
                    </span>
                    <span className="font-mono text-[12px] text-[#838387] tabular-nums">
                      {part.countLabel}
                    </span>
                  </div>

                  <p className="mt-1 flex items-center gap-2.5 text-[1.125rem] font-medium tracking-[-0.015em] text-[#efeee8]">
                    <span>{part.title}</span>
                    {active && <span aria-hidden="true" className="inline-block size-[6px] bg-[#bccf3f]" />}
                  </p>

                  <p className="mt-1 max-w-[42ch] text-[14px] leading-[1.5] text-[#cfcdc5]">
                    {part.description}
                  </p>

                  {/* Component tap indicators */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <div aria-hidden="true" className="flex items-center gap-[5px]">
                      {part.components.map((comp) => (
                        <span
                          key={comp}
                          className={`block size-[5px] transition-colors duration-300 ${
                            active ? 'bg-[#bccf3f]' : 'bg-[#838387]'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[12px] text-[#a9a8a3]">
                      {part.components.join(' · ')}
                    </span>
                  </div>
                </button>

                {/* Edge label between nodes */}
                {idx < AFTERLAB_PARTS.length - 1 && (
                  <div
                    className={`py-3 font-mono text-[12px] transition-opacity duration-300 ${
                      edgeActive(
                        part.id,
                        AFTERLAB_PARTS[idx + 1].id
                      )
                        ? 'opacity-100 text-[#a9a8a3]'
                        : 'opacity-30 text-[#838387]'
                    }`}
                  >
                    {idx === 0 && 'MQTT · device token ↓'}
                    {idx === 1 && 'telemetry · state ↓'}
                    {idx === 2 && 'history · memory ↓ · verified reads (Agent → Interfaces)'}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Interactive trace readout */}
      <div className="mt-6 border-t border-[#252527] pt-4 font-mono text-[12.5px] leading-[1.6]">
        {selectedPart ? (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="max-w-[56ch] text-[#efeee8]">
              <span className="mr-2 inline-block size-[6px] bg-[#bccf3f] align-middle" />
              {selectedPart.relationLabel}
            </p>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="shrink-0 text-[11px] tracking-label text-[#bccf3f] uppercase underline underline-offset-4 hover:text-[#efeee8]"
            >
              Reset trace
            </button>
          </div>
        ) : (
          <p className="text-[#a9a8a3]">
            Four parts, four relations, 20 components of the lab{' '}
            <span className="text-[#838387]">— select a part to trace it</span>
          </p>
        )}
      </div>
    </div>
  );
}
