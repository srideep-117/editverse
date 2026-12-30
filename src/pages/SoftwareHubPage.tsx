import { useMemo, useState } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { SOFTWARE_LIST } from "../data/software";
import type { SoftwareItem } from "../types/editverse";

interface SoftwareHubPageProps {
  selectedSoftwareId: string | null;
  onSelectSoftware: (id: string | null) => void;
}

type PricingFilter = "All" | "Free" | "Freemium" | "Paid";

export function SoftwareHubPage({ selectedSoftwareId, onSelectSoftware }: SoftwareHubPageProps) {
  const [pricingFilter, setPricingFilter] = useState<PricingFilter>("All");

  const filtered = useMemo(() => {
    return SOFTWARE_LIST.filter(
      (item) => pricingFilter === "All" || item.pricing === pricingFilter
    );
  }, [pricingFilter]);

  const activeSoftware: SoftwareItem | null = useMemo(
    () => SOFTWARE_LIST.find((s) => s.id === selectedSoftwareId) ?? null,
    [selectedSoftwareId]
  );

  return (
    <div className="page-enter mx-auto max-w-[1220px] px-6 py-10 sm:px-8 lg:px-10 lg:py-12">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#1A1E2C] pb-8">
        <div>
          <h1 className="text-[30px] font-bold tracking-[-0.02em] text-white sm:text-[38px]">
            Software Hub
          </h1>
          <p className="mt-2 max-w-[62ch] text-[15px] text-[#94A3B8]">
            Honest guidance for choosing your primary PC video editor based on budget, hardware
            specifications, and the types of videos you want to make.
          </p>
        </div>

        <div
          className="inline-flex items-center gap-1 rounded-xl bg-[#0F1117] p-1 border border-[#1E2333] shrink-0"
          role="tablist"
          aria-label="Filter software by pricing"
        >
          {(["All", "Free", "Freemium", "Paid"] as PricingFilter[]).map((filter) => (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={pricingFilter === filter}
              onClick={() => setPricingFilter(filter)}
              className={`rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                pricingFilter === filter
                  ? "bg-[#1E2233] text-white"
                  : "text-[#8E96AD] hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Software Recommendation Cards */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch">
        {filtered.map((sw) => (
          <article
            key={sw.id}
            className="card-surface card-surface-interactive flex flex-col rounded-2xl p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl font-[var(--font-display)] text-base font-bold text-white"
                style={{
                  background: `linear-gradient(135deg, ${sw.accentColor}45, ${sw.accentColor}15)`,
                  border: `1px solid ${sw.accentColor}60`,
                }}
              >
                {sw.monogram}
              </div>
              <span className="text-xs font-medium text-[#A78BFA]">{sw.pricing}</span>
            </div>

            <h2 className="mt-5 text-[20px] font-semibold text-white">{sw.name}</h2>
            <p className="mt-1 text-xs text-[#7E879E]">
              {sw.developer} · {sw.platforms}
            </p>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-[#9CA3AF]">{sw.summary}</p>

            <div className="mt-5 border-t border-[#1A1E2C] pt-4 text-xs text-[#8E96AD] space-y-1.5">
              <div className="flex justify-between gap-2">
                <span>Best for</span>
                <span className="text-right text-[#E2E8F0]">{sw.bestFor[0]}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>RAM baseline</span>
                <span className="font-mono text-right text-[#CBD5E1] tabular-nums">
                  {sw.minSpecs.ram.split(" ")[0]} {sw.minSpecs.ram.split(" ")[1]}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectSoftware(sw.id)}
              className="mt-5 w-full rounded-lg bg-[#161926] py-2.5 text-sm font-medium text-white border border-[#242A3E] hover:border-[#8B5CF6]/60 hover:bg-[#1B1F30] transition-colors"
            >
              View Breakdown
            </button>
          </article>
        ))}
      </div>

      {/* Side-by-Side Comparison Table */}
      <section className="mt-14">
        <h2 className="text-[22px] font-semibold text-white">Quick Comparison Matrix</h2>
        <p className="mt-1.5 text-sm text-[#94A3B8]">
          Compare core specifications and target skill levels across all six recommended tools.
        </p>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-[#1E2333] bg-[#0F1117]">
          <table className="w-full min-w-[700px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#1D2232] text-xs text-[#7E879E]">
                <th className="py-3.5 px-5 font-medium">Software</th>
                <th className="py-3.5 px-5 font-medium">Pricing</th>
                <th className="py-3.5 px-5 font-medium">Recommended Level</th>
                <th className="py-3.5 px-5 font-medium">Minimum RAM</th>
                <th className="py-3.5 px-5 font-medium">Platforms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171B28]">
              {SOFTWARE_LIST.map((sw) => (
                <tr key={sw.id} className="hover:bg-[#141724] transition-colors">
                  <td className="py-3.5 px-5 font-medium text-white">{sw.name}</td>
                  <td className="py-3.5 px-5 text-[#A78BFA]">{sw.pricing}</td>
                  <td className="py-3.5 px-5 text-[#A4ACC2]">{sw.recommendedLevel}</td>
                  <td className="py-3.5 px-5 font-mono text-xs text-[#CBD5E1] tabular-nums">
                    {sw.minSpecs.ram}
                  </td>
                  <td className="py-3.5 px-5 text-[#94A3B8]">{sw.platforms}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Software Detail Drawer */}
      {activeSoftware && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSoftware.name} guide`}
        >
          <button
            type="button"
            className="fixed inset-0 bg-black/72 backdrop-blur-sm"
            onClick={() => onSelectSoftware(null)}
            aria-label="Close software breakdown"
          />
          <div className="relative z-10 flex h-full w-full max-w-[520px] flex-col bg-[#0C0E14] border-l border-[#22273A] shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[#1D2232] p-6">
              <div>
                <p className="text-xs text-[#A78BFA]">
                  {activeSoftware.pricing} · {activeSoftware.platforms}
                </p>
                <h2 className="mt-1.5 text-2xl font-semibold text-white">{activeSoftware.name}</h2>
                <p className="mt-1 text-xs text-[#7E879E]">{activeSoftware.priceNote}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectSoftware(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#151824] text-[#CBD5E1] hover:text-white"
                aria-label="Close drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <p className="text-[15px] leading-relaxed text-[#A4ACC2]">
                {activeSoftware.summary}
              </p>

              <div>
                <h3 className="text-sm font-semibold text-white">Best for</h3>
                <p className="mt-2 text-sm text-[#CBD5E1]">{activeSoftware.bestFor.join(" · ")}</p>
              </div>

              <div className="rounded-xl border border-[#1E2333] bg-[#11141E] p-5">
                <h3 className="text-sm font-semibold text-white">Key strengths</h3>
                <ul className="mt-3 space-y-2 text-sm text-[#A4ACC2]">
                  {activeSoftware.strengths.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">Things to consider</h3>
                <ul className="mt-2 space-y-1.5 text-sm text-[#94A3B8]">
                  {activeSoftware.tradeoffs.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#1E2333] bg-[#0F1117] p-5 space-y-2 text-sm">
                <h3 className="font-semibold text-white">Recommended PC baseline</h3>
                <div className="flex justify-between gap-4 pt-1">
                  <span className="text-[#7E879E]">Memory</span>
                  <span className="font-mono text-xs text-[#E2E8F0]">{activeSoftware.minSpecs.ram}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#7E879E]">Graphics</span>
                  <span className="font-mono text-xs text-[#E2E8F0] text-right">
                    {activeSoftware.minSpecs.gpu}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#7E879E]">Storage</span>
                  <span className="font-mono text-xs text-[#E2E8F0] text-right">
                    {activeSoftware.minSpecs.storage}
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-[#1D2232] p-5">
              <a
                href={activeSoftware.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="accent-button flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold text-white"
              >
                Visit Official Site
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
