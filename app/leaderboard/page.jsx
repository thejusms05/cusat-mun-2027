"use client";

import { useMemo, useState } from "react";
import { CA_LEADERBOARD_DATA, LEADERBOARD_META } from "../../lib/caLeaderboard";

export default function CALeaderboardPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const rankedData = useMemo(() => {
    const sorted = [...CA_LEADERBOARD_DATA].sort(
      (a, b) => b.delegates - a.delegates
    );

    let currentRank = 0;
    let lastDelegates = null;

    return sorted.map((entry) => {
      if (entry.delegates !== lastDelegates) {
        currentRank += 1;
        lastDelegates = entry.delegates;
      }
      return {
        ...entry,
        rank: currentRank,
      };
    });
  }, []);

  const podiumOrder = useMemo(() => {
    return [1, 2, 3]
      .map((rank) => {
        const entries = rankedData.filter((entry) => entry.rank === rank);
        if (entries.length === 0) return null;
        return {
          rank,
          delegates: entries[0].delegates,
          codes: entries.map((entry) => entry.code),
        };
      })
      .filter(Boolean);
  }, [rankedData]);

  const filteredRows = useMemo(() => {
    const q = searchQuery.replace(/\s+/g, "").toLowerCase();
    if (!q) return rankedData;
    return rankedData.filter((item) =>
      item.code.replace(/\s+/g, "").toLowerCase().includes(q)
    );
  }, [rankedData, searchQuery]);

  return (
    <main className="min-h-screen bg-[#072015] text-[#F4ECD8] px-4 pt-28 pb-20 md:pt-32">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <header className="text-center mb-12">
          <p className="text-xs md:text-sm tracking-[0.28em] uppercase text-[#C9A24D] mb-3">
            CUSAT Model United Nations 2027
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-wide text-[#E6B85C]">
            Campus Ambassador Leaderboard
          </h1>

          {/* Gold Divider */}
          <div className="flex items-center justify-center gap-3 my-5">
            <span className="h-[1px] w-16 bg-gradient-to-r from-transparent to-[#C9A24D]" />
            <span className="h-2 w-2 rotate-45 bg-[#E6B85C]" />
            <span className="h-[1px] w-16 bg-gradient-to-l from-transparent to-[#C9A24D]" />
          </div>

          {/* As-of Date Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/40 bg-[#0D2F1F] px-4 py-1.5 text-xs md:text-sm text-[#F0D58B]">
            <span className="h-2 w-2 rounded-full bg-[#E6B85C]" />
            <span>
              Standings as of{" "}
              <strong className="text-[#E6B85C]">
                {LEADERBOARD_META.asOfDate}
              </strong>
            </span>
          </div>
          <p className="mt-2.5 text-xs text-[#9AB3A5]">
            {LEADERBOARD_META.sourceNote}
          </p>
        </header>

        {/* Top 3 Podium */}
        {!searchQuery && podiumOrder.length === 3 && (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end mb-12">
            {podiumOrder.map((entry) => {
              const isFirst = entry.rank === 1;
              const isSecond = entry.rank === 2;

              const badgeLabel = isFirst
                ? "1st Place"
                : isSecond
                ? "2nd Place"
                : "3rd Place";

              const accentBorder = isFirst
                ? "border-[#E6B85C] bg-[#0F3524]"
                : isSecond
                ? "border-[#C4CBC7]/50 bg-[#0B291C]"
                : "border-[#B87D4B]/60 bg-[#0B291C]";

              const accentText = isFirst
                ? "text-[#E6B85C]"
                : isSecond
                ? "text-[#D9E0DC]"
                : "text-[#D89865]";

              const orderClass = isFirst
                ? "md:order-2"
                : isSecond
                ? "md:order-1"
                : "md:order-3";

              return (
                <div
                  key={entry.rank}
                  className={`rounded-xl border p-6 text-center transition-colors ${accentBorder} ${orderClass} ${
                    isFirst
                      ? "md:py-9 md:-translate-y-2 shadow-lg shadow-black/30"
                      : ""
                  }`}
                >
                  <div
                    className={`text-xs uppercase tracking-[0.2em] font-semibold mb-2 ${accentText}`}
                  >
                    {badgeLabel}
                    {entry.codes.length > 1 ? " (Tie)" : ""}
                  </div>
                  <div
                    className={`font-serif font-bold tracking-wider text-[#FBF5E6] ${
                      entry.codes.length > 1 ? "text-2xl" : "text-3xl"
                    }`}
                  >
                    {entry.codes.join(" · ")}
                  </div>
                  <div className="mt-4 pt-3 border-t border-[#C9A24D]/20">
                    <span className={`text-3xl font-bold ${accentText}`}>
                      {entry.delegates}
                    </span>
                    <span className="block text-[11px] uppercase tracking-[0.18em] text-[#9AB3A5] mt-0.5">
                      {entry.delegates === 1 ? "Delegate" : "Delegates"}
                      {entry.codes.length > 1 ? " each" : ""}
                    </span>
                  </div>
                </div>
              );
            })}
          </section>
        )}
        {/* Search Bar */}
        <div className="mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <h2 className="font-serif text-xl text-[#E6B85C] tracking-wide">
            Official Standings
          </h2>
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Find LB Code (e.g. CM24)..."
              className="w-full rounded-lg border border-[#C9A24D]/35 bg-[#0B291C] px-3.5 py-2 text-sm text-[#F4ECD8] placeholder-[#7F9C8D] focus:border-[#E6B85C] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#9AB3A5] hover:text-[#E6B85C]"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Full Standings Table */}
        <div className="overflow-hidden rounded-xl border border-[#C9A24D]/35 bg-[#0A261A]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#C9A24D]/30 bg-[#0E3222] text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#E6B85C]">
                <th className="py-3.5 px-5 w-24">Rank</th>
                <th className="py-3.5 px-5">LB Code</th>
                <th className="py-3.5 px-5 text-right">No. of Delegates</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#C9A24D]/15 text-sm sm:text-base">
              {filteredRows.length > 0 ? (
                filteredRows.map((entry) => (
                  <tr
                    key={entry.code}
                    className={`transition-colors hover:bg-[#113A27]/60 ${
                      entry.rank <= 3 ? "bg-[#0D3020]/50" : ""
                    }`}
                  >
                    <td className="py-3.5 px-5 font-semibold">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs ${
                          entry.rank === 1
                            ? "bg-[#E6B85C] text-[#072015] font-bold"
                            : entry.rank === 2
                            ? "bg-[#D9E0DC] text-[#072015] font-bold"
                            : entry.rank === 3
                            ? "bg-[#C88A55] text-[#072015] font-bold"
                            : "text-[#9AB3A5]"
                        }`}
                      >
                        {entry.rank}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 font-mono font-medium tracking-wider text-[#FBF5E6]">
                      {entry.code}
                    </td>
                    <td className="py-3.5 px-5 text-right font-semibold text-[#E6B85C]">
                      {entry.delegates}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={3}
                    className="py-10 text-center text-sm text-[#9AB3A5]"
                  >
                    No Campus Ambassador found matching &ldquo;{searchQuery}&rdquo;.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-6 space-y-1.5 text-center text-xs text-[#7F9C8D]">
          <p>
            Discrepancies in referral counts? Reach out to Delegate Affairs with
            your LB Code.
          </p>
          <p className="text-[#9AB3A5]">
            <a
              href="tel:+919497107085"
              className="whitespace-nowrap font-semibold text-[#E6B85C] hover:underline"
            >
              +91 94971 07085
            </a>{" "}
            (Lakshmi Bijumohan) &middot;{" "}
            <a
              href="tel:+918089010825"
              className="whitespace-nowrap font-semibold text-[#E6B85C] hover:underline"
            >
              +91 80890 10825
            </a>{" "}
            (Ishita Sudhir)
          </p>
        </div>
      </div>
    </main>
  );
}
