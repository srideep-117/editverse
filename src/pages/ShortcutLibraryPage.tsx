import { useMemo, useState } from "react";
import { Check, Copy, Search } from "lucide-react";
import { SHORTCUTS } from "../data/shortcuts";
import type { ShortcutCategory, SoftwareName } from "../types/editverse";

const SOFTWARE_FILTERS: Array<"All" | SoftwareName> = [
  "All",
  "DaVinci Resolve",
  "Adobe Premiere Pro",
  "CapCut Desktop",
  "Filmora",
  "Shotcut",
  "Kdenlive",
];

const CATEGORIES: Array<"All" | ShortcutCategory> = [
  "All",
  "Playback",
  "Timeline",
  "Tools",
  "Audio",
  "Color",
  "Export",
];

export function ShortcutLibraryPage() {
  const [query, setQuery] = useState("");
  const [os, setOs] = useState<"windows" | "mac">("windows");
  const [software, setSoftware] = useState<"All" | SoftwareName>("All");
  const [category, setCategory] = useState<"All" | ShortcutCategory>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHORTCUTS.filter((item) => {
      const swOk = software === "All" || item.software === software;
      const catOk = category === "All" || item.category === category;
      const keyText = os === "windows" ? item.windows : item.mac;
      const qOk =
        !q ||
        item.action.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.software.toLowerCase().includes(q) ||
        keyText.toLowerCase().includes(q);
      return swOk && catOk && qOk;
    });
  }, [query, os, software, category]);

  const handleCopy = async (id: string, combo: string) => {
    try {
      await navigator.clipboard.writeText(combo);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
      setCopiedId(null);
    }
  };

  return (
    <div className="page-enter mx-auto max-w-[1220px] px-6 py-10 sm:px-8 lg:px-10 lg:py-12">
      {/* Header */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#1A1E2C] pb-8">
        <div>
          <h1 className="text-[30px] font-bold tracking-[-0.02em] text-white sm:text-[38px]">
            Shortcut Library
          </h1>
          <p className="mt-2 max-w-[62ch] text-[15px] text-[#94A3B8]">
            Search verified keyboard shortcuts across every major PC video editor. Switch between
            Windows and macOS keymaps instantly.
          </p>
        </div>

        {/* OS Switcher */}
        <div
          className="inline-flex items-center gap-1 rounded-xl bg-[#0F1117] p-1 border border-[#1E2333] shrink-0"
          role="group"
          aria-label="Operating system keymap"
        >
          <button
            type="button"
            onClick={() => setOs("windows")}
            className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
              os === "windows" ? "bg-[#1E2233] text-white" : "text-[#8E96AD] hover:text-white"
            }`}
          >
            Windows
          </button>
          <button
            type="button"
            onClick={() => setOs("mac")}
            className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
              os === "mac" ? "bg-[#1E2233] text-white" : "text-[#8E96AD] hover:text-white"
            }`}
          >
            macOS
          </button>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6D768E]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search action or key (e.g. Blade, Ctrl + K)..."
              aria-label="Search keyboard shortcuts"
              className="w-full rounded-lg bg-[#0F1117] py-2.5 pl-10 pr-4 text-sm text-white placeholder-[#6D768E] border border-[#222738] focus:border-[#8B5CF6] focus:outline-none"
            />
          </div>

          <label htmlFor="sw-filter" className="sr-only">
            Filter by editing software
          </label>
          <select
            id="sw-filter"
            value={software}
            onChange={(e) => setSoftware(e.target.value as "All" | SoftwareName)}
            className="rounded-lg bg-[#0F1117] px-3.5 py-2.5 text-sm text-white border border-[#222738] focus:border-[#8B5CF6] focus:outline-none"
          >
            {SOFTWARE_FILTERS.map((sw) => (
              <option key={sw} value={sw}>
                {sw === "All" ? "All Software" : sw}
              </option>
            ))}
          </select>
        </div>

        <p className="text-sm text-[#8E96AD] tabular-nums">
          {filtered.length} {filtered.length === 1 ? "shortcut" : "shortcuts"}
        </p>
      </div>

      {/* Category Filter Strip */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap ${
                active
                  ? "bg-[#1B1F30] border-[#8B5CF6]/60 text-white"
                  : "bg-[#0F1117] border-[#1E2333] text-[#8E96AD] hover:text-white hover:border-[#2C344D]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Results Table */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#1F2433] bg-[#0F1117] p-12 text-center">
          <p className="text-base font-medium text-white">No shortcuts found.</p>
          <p className="mt-1.5 text-sm text-[#8E96AD]">
            Try broadening your search or resetting software and category filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSoftware("All");
              setCategory("All");
            }}
            className="mt-5 rounded-lg bg-[#1A1E2D] px-4 py-2 text-sm font-medium text-white border border-[#2C334B] hover:border-[#8B5CF6]/50"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#1E2333] bg-[#0F1117]">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#1D2232] text-xs text-[#7E879E]">
                <th className="py-3.5 px-5 font-medium">Action</th>
                <th className="py-3.5 px-5 font-medium">Software</th>
                <th className="py-3.5 px-5 font-medium">Category</th>
                <th className="py-3.5 px-5 font-medium text-right">
                  {os === "windows" ? "Windows Shortcut" : "macOS Shortcut"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#171B28]">
              {filtered.map((item) => {
                const combo = os === "windows" ? item.windows : item.mac;
                const isCopied = copiedId === item.id;
                return (
                  <tr key={item.id} className="hover:bg-[#131622] transition-colors">
                    <td className="py-3.5 px-5">
                      <p className="font-medium text-white">{item.action}</p>
                      <p className="mt-0.5 text-xs text-[#7E879E]">{item.description}</p>
                    </td>
                    <td className="py-3.5 px-5 text-[#CBD5E1] whitespace-nowrap">
                      {item.software}
                    </td>
                    <td className="py-3.5 px-5 text-[#94A3B8] whitespace-nowrap">
                      {item.category}
                    </td>
                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, combo)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[#161926] px-3 py-1.5 font-mono text-xs font-medium text-[#E2E8F0] border border-[#282F45] hover:border-[#8B5CF6]/60 hover:text-white transition-colors"
                        title="Copy shortcut"
                      >
                        <span>{combo}</span>
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-[#A78BFA]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-[#6D768E]" />
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
