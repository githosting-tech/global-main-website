"use client";

import { useState } from "react";
import AdminCard from "./AdminCard";
import { useAdmin } from "./AdminThemeContext";

const RING_COLORS = ["#22D3EE", "#38BDF8", "#34D399", "#A855F7", "#FBBF24", "#F472B6"];

const LEVEL_COLORS = [
  "from-cyan-500 to-sky-300 shadow-[0_0_16px_-2px_rgba(34,211,238,0.65)]",
  "from-emerald-500 to-teal-300 shadow-[0_0_16px_-2px_rgba(16,185,129,0.6)]",
  "from-violet-600 to-fuchsia-400 shadow-[0_0_16px_-2px_rgba(168,85,247,0.6)]",
  "from-amber-500 to-orange-400 shadow-[0_0_16px_-2px_rgba(245,158,11,0.6)]",
];

const BAND_ACCENTS = [
  { badge: "bg-cyan-500/15 text-cyan-300 ring-1 ring-cyan-400/30", orb: "bg-cyan-400", border: "border-cyan-400/30 hover:border-cyan-300/65", text: "from-cyan-300 to-sky-400" },
  { badge: "bg-blue-500/15 text-blue-300 ring-1 ring-blue-400/30", orb: "bg-blue-400", border: "border-blue-400/30 hover:border-blue-300/65", text: "from-sky-300 to-blue-400" },
  { badge: "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/30", orb: "bg-emerald-400", border: "border-emerald-400/30 hover:border-emerald-300/65", text: "from-emerald-300 to-teal-400" },
  { badge: "bg-amber-500/15 text-amber-300 ring-1 ring-amber-400/30", orb: "bg-amber-400", border: "border-amber-400/30 hover:border-amber-300/65", text: "from-amber-300 to-orange-400" },
];

const chartEffects = `
@keyframes bgx-grow { from { transform: scaleY(0); } }
@keyframes bgx-fill { from { transform: scaleX(0); } }
@keyframes bgx-draw { from { stroke-dasharray: 0 352; } }
.bgx-grow { transform-origin: bottom; animation: bgx-grow .9s cubic-bezier(.2,.9,.2,1) backwards; }
.bgx-fill { transform-origin: left; animation: bgx-fill 1.1s cubic-bezier(.2,.9,.2,1) backwards; }
.bgx-draw { animation: bgx-draw 1.2s ease-out backwards; }
@media (prefers-reduced-motion: reduce) {
  .bgx-grow,.bgx-fill,.bgx-draw { animation: none; }
}
`;

export default function DashboardCharts({
  departmentMetrics = [],
  intakeByLevel = [],
  galleryBreakdown = [],
  packageBands = [],
}) {
  const { theme } = useAdmin();
  const isDark = theme === "dark";
  const [hoveredDept, setHoveredDept] = useState(null);
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const maxDeptMetric = Math.max(1, ...departmentMetrics.flatMap((d) => [d.faculty, d.labs]));
  const totalSeats = intakeByLevel.reduce((s, i) => s + i.seats, 0) || 1;
  const totalGallery = galleryBreakdown.reduce((s, g) => s + g.count, 0) || 1;

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const gallerySegments = galleryBreakdown.reduce(
    (acc, item, idx) => {
      const fraction = item.count / totalGallery;
      const dash = fraction * circumference;
      acc.items.push({
        ...item,
        color: RING_COLORS[idx % RING_COLORS.length],
        dashArray: `${dash} ${circumference - dash}`,
        dashOffset: -acc.offset,
        pct: Math.round(fraction * 100),
      });
      acc.offset += dash;
      return acc;
    },
    { items: [], offset: 0 }
  ).items;

  const track = isDark ? "bg-white/5" : "bg-indigo-50";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <style>{chartEffects}</style>

      <AdminCard
        title="Departmental Academic Resources"
        subtitle="Real faculty strength & specialized laboratory count per department"
        className="lg:col-span-7"
        action={
          <div className="flex items-center gap-2 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-2.5 py-1 text-sky-400 ring-1 ring-sky-400/25">
              <span className="h-2 w-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38BDF8]" />
              Faculty
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 px-2.5 py-1 text-cyan-300 ring-1 ring-cyan-400/25">
              <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#22D3EE]" />
              Labs
            </span>
          </div>
        }
      >
        {departmentMetrics.length === 0 ? (
          <p className="text-xs text-slate-400 py-8 text-center">No department data available.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 items-end pt-4 pb-2 min-h-[220px]">
            {departmentMetrics.map((dept, idx) => {
              const facultyHeight = Math.max(14, Math.round((dept.faculty / maxDeptMetric) * 140));
              const labsHeight = Math.max(14, Math.round((dept.labs / maxDeptMetric) * 140));
              const isHovered = hoveredDept === dept.name;
              const delay = { animationDelay: `${idx * 90}ms` };

              return (
                <div
                  key={dept.name}
                  onMouseEnter={() => setHoveredDept(dept.name)}
                  onMouseLeave={() => setHoveredDept(null)}
                  className={`relative flex flex-col items-center rounded-2xl p-2 transition-all duration-300 ${
                    isHovered ? `-translate-y-1 ${track}` : ""
                  } ${hoveredDept && !isHovered ? "opacity-50" : ""}`}
                >
                  {isHovered && (
                    <div className="absolute -top-9 left-1/2 -translate-x-1/2 z-10 max-w-[180px] truncate sm:max-w-none sm:whitespace-nowrap rounded-full bg-slate-950 px-3 py-1.5 text-[10px] font-semibold text-white shadow-xl ring-1 ring-cyan-400/40">
                      {dept.name}: {dept.faculty} Faculty • {dept.labs} Labs
                    </div>
                  )}

                  <div className="flex h-[160px] items-end gap-1.5">
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[11px] font-black text-sky-400">{dept.faculty}</span>
                      <div
                        className="bgx-grow w-5 sm:w-6 rounded-full bg-gradient-to-t from-blue-600 via-sky-500 to-sky-300 shadow-[0_0_18px_-2px_rgba(56,189,248,0.7)]"
                        style={{ height: `${facultyHeight}px`, ...delay }}
                      />
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <span className="text-[11px] font-black text-cyan-300">{dept.labs}</span>
                      <div
                        className="bgx-grow w-5 sm:w-6 rounded-full bg-gradient-to-t from-teal-600 via-cyan-400 to-cyan-200 shadow-[0_0_18px_-2px_rgba(34,211,238,0.75)]"
                        style={{ height: `${labsHeight}px`, ...delay }}
                      />
                    </div>
                  </div>

                  <p className={`mt-2 text-center text-xs font-bold ${isDark ? "text-slate-200" : "text-slate-700"}`}>
                    {dept.name}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </AdminCard>

      <AdminCard
        title="Approved Seat Intake by Program Level"
        subtitle={`Total sanctioned capacity: ${totalSeats} seats across ${intakeByLevel.reduce((s, i) => s + i.courses, 0)} programs`}
        className="lg:col-span-5"
      >
        <div className="space-y-5">
          {intakeByLevel.map((item, idx) => {
            const pct = Math.round((item.seats / totalSeats) * 100);
            const barColor = LEVEL_COLORS[Math.min(idx, LEVEL_COLORS.length - 1)];

            return (
              <div key={item.label} className="group/row space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-bold transition-transform group-hover/row:translate-x-1">{item.label}</span>
                  <span className="shrink-0 font-semibold text-slate-400">
                    {item.seats} seats ({item.courses} {item.courses === 1 ? "course" : "courses"})
                  </span>
                </div>
                <div className={`h-3 w-full overflow-hidden rounded-full ${track}`}>
                  <div
                    className={`bgx-fill h-full rounded-full bg-gradient-to-r ${barColor} group-hover/row:brightness-125 transition`}
                    style={{ width: `${Math.max(6, pct)}%`, animationDelay: `${idx * 120}ms` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </AdminCard>

      <AdminCard
        title="Media Archive Distribution"
        subtitle="Published gallery photographs grouped by campus category"
        className="lg:col-span-5"
      >
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="relative flex h-44 w-44 shrink-0 items-center justify-center">
            <div aria-hidden="true" className="absolute inset-6 rounded-full bg-cyan-400/20 blur-2xl" />
            <svg viewBox="0 0 150 150" className="relative h-full w-full -rotate-90">
              <circle cx="75" cy="75" r={radius} fill="transparent" stroke={isDark ? "#0F2442" : "#E0F2FE"} strokeWidth="14" />
              {gallerySegments.map((seg) => (
                <circle
                  key={seg.category}
                  cx="75"
                  cy="75"
                  r={radius}
                  fill="transparent"
                  stroke={seg.color}
                  strokeWidth={hoveredCategory === seg.category ? 20 : 14}
                  strokeDasharray={seg.dashArray}
                  strokeDashoffset={seg.dashOffset}
                  opacity={hoveredCategory && hoveredCategory !== seg.category ? 0.3 : 1}
                  className="bgx-draw transition-all duration-300"
                />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black bg-gradient-to-br from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent">
                {totalGallery}
              </span>
              <span className="text-[11px] font-bold text-slate-400">Photos</span>
            </div>
          </div>

          <div className="flex-1 w-full space-y-1">
            {gallerySegments.map((seg) => (
              <div
                key={seg.category}
                onMouseEnter={() => setHoveredCategory(seg.category)}
                onMouseLeave={() => setHoveredCategory(null)}
                className={`flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-xs transition-all hover:translate-x-1 ${
                  isDark ? "hover:bg-white/5" : "hover:bg-indigo-50"
                }`}
              >
                <span className="inline-flex items-center gap-2 font-semibold">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: seg.color, boxShadow: `0 0 10px ${seg.color}` }} />
                  {seg.category}
                </span>
                <span className="font-semibold tabular-nums text-slate-400">
                  {seg.count} ({seg.pct}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </AdminCard>

      <AdminCard
        title="Placement Offer Package Bands"
        subtitle="Institutional placement breakdown from Corporate Resource Centre data"
        className="lg:col-span-7"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {packageBands.map((band, idx) => {
            const accent = BAND_ACCENTS[idx % BAND_ACCENTS.length];
            return (
              <div
                key={band.id || band.range}
                className={`group/band relative overflow-hidden rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? `${accent.border} bg-[#071529]/85 hover:shadow-[0_14px_32px_-12px_rgba(34,211,238,0.4)]`
                    : "border-sky-100 bg-white hover:shadow-lg"
                }`}
              >
                <div aria-hidden="true" className={`absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-25 blur-2xl transition-transform duration-500 group-hover/band:scale-[2] ${accent.orb}`} />
                <div className="relative flex items-center justify-between gap-2">
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${isDark ? accent.badge : "bg-sky-50 text-sky-700"}`}>{band.badge}</span>
                  <span className={`text-lg font-black bg-gradient-to-r bg-clip-text text-transparent ${accent.text}`}>{band.count}</span>
                </div>
                <p className="relative mt-3 text-lg font-black tracking-tight">{band.range}</p>
              </div>
            );
          })}
        </div>
      </AdminCard>
    </div>
  );
}