import { useState } from 'react';
import { CHOKEPOINT_NODES, type ChokepointNode } from '../data/ritvamData';

export function RitvamChokepointDiagram() {
  const [selectedId, setSelectedId] = useState<ChokepointNode['id'] | null>(null);
  const selectedNode = CHOKEPOINT_NODES.find((n) => n.id === selectedId) ?? null;

  const isHighlighted = (id: ChokepointNode['id']) => {
    if (!selectedNode) return true;
    if (selectedNode.id === id) return true;
    return selectedNode.connectedTo.includes(id);
  };

  const handleSelect = (id: ChokepointNode['id']) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const edgeActive = (from: ChokepointNode['id'], to: ChokepointNode['id']) => {
    if (!selectedNode) return true;
    return (
      (selectedNode.id === from && selectedNode.connectedTo.includes(to)) ||
      (selectedNode.id === to && selectedNode.connectedTo.includes(from))
    );
  };

  return (
    <div className="relative">
      <div className="relative border-l border-(--c-rule-strong) pl-6 md:pl-8">
        <ol className="space-y-2">
          {CHOKEPOINT_NODES.map((node, idx) => {
            const active = selectedId === node.id;
            const visible = isHighlighted(node.id);

            return (
              <li key={node.id} className="relative">
                {/* Node spine square */}
                <span
                  aria-hidden="true"
                  className={`absolute top-3 -left-[29px] md:-left-[37px] flex items-center justify-center transition-colors duration-300 ${
                    node.id === 'policy'
                      ? 'size-[21px] border bg-(--c-bg)'
                      : 'size-[9px]'
                  } ${
                    active
                      ? 'border-[#bccf3f]'
                      : visible
                        ? 'border-(--c-subtle)'
                        : 'border-(--c-rule)'
                  }`}
                >
                  <span
                    className={`block size-[7px] transition-colors duration-300 ${
                      active
                        ? 'bg-[#bccf3f]'
                        : visible
                          ? 'bg-(--c-fg)'
                          : 'bg-(--c-rule-strong)'
                    }`}
                  />
                </span>

                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelect(node.id)}
                  className={`group w-full border py-3 px-3.5 -mx-3.5 text-left transition-all duration-300 ${
                    active
                      ? 'border-(--c-rule-strong) bg-(--c-plate)'
                      : 'border-transparent hover:border-(--c-rule) hover:bg-(--c-plate)/60'
                  } ${visible ? 'opacity-100' : 'opacity-40'}`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-[11px] font-semibold tracking-label text-(--c-subtle) uppercase">
                      {node.kicker}
                    </span>
                    <span className="font-mono text-[12px] text-(--c-subtle) tabular-nums">
                      {node.countLabel}
                    </span>
                  </div>

                  <p className="mt-1 flex items-center gap-2.5 text-[1.125rem] font-medium tracking-[-0.015em] text-(--c-fg)">
                    <span>{node.title}</span>
                    {active && (
                      <span aria-hidden="true" className="inline-block size-[6px] bg-[#bccf3f]" />
                    )}
                  </p>

                  <p className="mt-1 max-w-[46ch] text-[14px] leading-[1.5] text-(--c-muted)">
                    {node.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                    <div aria-hidden="true" className="flex items-center gap-[5px]">
                      {node.components.map((comp) => (
                        <span
                          key={comp}
                          className={`block size-[5px] transition-colors duration-300 ${
                            active ? 'bg-[#bccf3f]' : 'bg-(--c-subtle)'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[12px] text-(--c-subtle)">
                      {node.components.join(' · ')}
                    </span>
                  </div>
                </button>

                {idx < CHOKEPOINT_NODES.length - 1 && (
                  <div
                    className={`py-2.5 font-mono text-[12px] transition-opacity duration-300 ${
                      edgeActive(node.id, CHOKEPOINT_NODES[idx + 1].id)
                        ? 'opacity-100 text-(--c-muted)'
                        : 'opacity-30 text-(--c-subtle)'
                    }`}
                  >
                    {idx === 0 && 'deterministic rules → semantic classifier ↓'}
                    {idx === 1 && 'tenant scope · cost & sensitivity policy ↓'}
                    {idx === 2 && 'immutable event → 2-year retention API ↓'}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-6 border-t border-(--c-rule) pt-4 font-mono text-[12.5px] leading-[1.6]">
        {selectedNode ? (
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="max-w-[56ch] text-(--c-fg)">
              <span className="mr-2 inline-block size-[6px] bg-[#bccf3f] align-middle" />
              {selectedNode.relationLabel}
            </p>
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="shrink-0 text-[11px] tracking-label text-(--c-signal-ink) uppercase underline underline-offset-4 hover:text-(--c-fg)"
            >
              Reset trace
            </button>
          </div>
        ) : (
          <p className="text-(--c-muted)">
            Four enforcement layers, zero bypass paths{' '}
            <span className="text-(--c-subtle)">— select a layer to trace it</span>
          </p>
        )}
      </div>
    </div>
  );
}
