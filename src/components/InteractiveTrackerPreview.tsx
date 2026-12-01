"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Plus, RotateCcw, TrendingUp } from "lucide-react";
import { PRODUCTS, SAMPLE_TRACKER_SESSIONS, TrackerExercise } from "@/lib/products";

export function InteractiveTrackerPreview() {
  const bundleUrl =
    PRODUCTS.find((p) => p.id === "prod_gym_essentials_bundle")
      ?.externalCheckoutUrl ?? "/products/gym-essentials-bundle";
  const [activeSessionId, setActiveSessionId] = useState<string>(
    SAMPLE_TRACKER_SESSIONS[0].id
  );
  const [unit, setUnit] = useState<"kg" | "lbs">("kg");
  const [exercisesBySession, setExercisesBySession] = useState<
    Record<string, TrackerExercise[]>
  >(() =>
    Object.fromEntries(
      SAMPLE_TRACKER_SESSIONS.map((s) => [s.id, s.exercises.map((e) => ({ ...e }))])
    )
  );
  const [newName, setNewName] = useState("");
  const [newWeight, setNewWeight] = useState("60");
  const [newSets, setNewSets] = useState("3");
  const [newReps, setNewReps] = useState("10");

  const sessionMeta =
    SAMPLE_TRACKER_SESSIONS.find((s) => s.id === activeSessionId) ??
    SAMPLE_TRACKER_SESSIONS[0];
  const exercises = exercisesBySession[sessionMeta.id] ?? sessionMeta.exercises;

  const factor = unit === "kg" ? 1 : 2.20462;
  const displayWeight = (kg: number) =>
    unit === "kg" ? Number(kg.toFixed(1)) : Math.round(kg * factor);

  const totalVolumeKg = exercises.reduce(
    (sum, ex) => sum + ex.sets * ex.reps * ex.weightKg,
    0
  );
  const completedCount = exercises.filter((ex) => ex.completed).length;
  const topExercise = exercises.reduce(
    (best, cur) => (cur.weightKg > best.weightKg ? cur : best),
    exercises[0]
  );
  const estimatedOneRmKg = topExercise
    ? topExercise.weightKg * (1 + topExercise.reps / 30)
    : 0;

  const chartSeries = [
    ...sessionMeta.weeklyVolumeKg.slice(0, 5),
    {
      week: "W6 (Live)",
      volume: totalVolumeKg,
    },
  ];
  const maxVal = Math.max(...chartSeries.map((d) => d.volume), 1);
  const minVal = Math.min(...chartSeries.map((d) => d.volume), 0) * 0.85;

  const svgWidth = 520;
  const svgHeight = 160;
  const padX = 28;
  const padY = 20;

  const points = chartSeries.map((point, index) => {
    const x =
      padX + (index / Math.max(chartSeries.length - 1, 1)) * (svgWidth - padX * 2);
    const ratio = (point.volume - minVal) / Math.max(maxVal - minVal, 1);
    const y = svgHeight - padY - ratio * (svgHeight - padY * 2);
    return { ...point, x, y };
  });

  const linePath = points
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${
    svgHeight - padY
  } L ${points[0].x.toFixed(1)} ${svgHeight - padY} Z`;

  function updateExercise(id: string, patch: Partial<TrackerExercise>) {
    setExercisesBySession((prev) => ({
      ...prev,
      [sessionMeta.id]: prev[sessionMeta.id].map((ex) =>
        ex.id === id ? { ...ex, ...patch } : ex
      ),
    }));
  }

  function handleAddExercise(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    const rawWeight = Math.max(1, Number(newWeight) || 20);
    const weightKg = unit === "kg" ? rawWeight : Number((rawWeight / factor).toFixed(1));
    const sets = Math.max(1, Math.min(12, Number(newSets) || 3));
    const reps = Math.max(1, Math.min(50, Number(newReps) || 10));

    setExercisesBySession((prev) => ({
      ...prev,
      [sessionMeta.id]: [
        ...prev[sessionMeta.id],
        {
          id: `custom-${Date.now()}`,
          name: trimmed,
          muscle: "Custom",
          sets,
          reps,
          weightKg,
          prevWeightKg: Number((weightKg * 0.95).toFixed(1)),
          completed: true,
        },
      ],
    }));
    setNewName("");
  }

  function resetDemo() {
    setExercisesBySession(
      Object.fromEntries(
        SAMPLE_TRACKER_SESSIONS.map((s) => [s.id, s.exercises.map((e) => ({ ...e }))])
      )
    );
  }

  return (
    <section
      id="preview"
      data-surface="dark"
      className="bg-[#1B2118] py-16 text-[#F5F5F0] sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#C9F36A]">
              Interactive Workout Tracker Preview
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
              Test how RepForge tracks progressive overload live.
            </h2>
            <p className="mt-3 text-base text-[#DCE6EB]/85">
              Switch splits, adjust weights or reps, check off completed sets, and watch your
              session tonnage and 6-week progress chart recalculate instantly.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Weight unit toggle"
              className="inline-flex rounded-lg border border-[#F5F5F0]/20 bg-[#141912] p-1"
            >
              {(["kg", "lbs"] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => setUnit(u)}
                  className={`min-h-[36px] cursor-pointer rounded-md px-3 font-mono text-xs font-bold uppercase transition-colors ${
                    unit === u
                      ? "bg-[#C9F36A] text-[#1B2118]"
                      : "text-[#DCE6EB] hover:text-white"
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-[#F5F5F0]/20 px-3.5 py-2 text-xs font-semibold text-[#DCE6EB] transition-colors hover:border-[#C9F36A] hover:text-[#C9F36A]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Sample
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Sample workout split">
          {SAMPLE_TRACKER_SESSIONS.map((session) => {
            const active = session.id === sessionMeta.id;
            return (
              <button
                key={session.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSessionId(session.id)}
                className={`min-h-[44px] cursor-pointer rounded-lg border px-4 py-2 text-left transition-colors ${
                  active
                    ? "border-[#C9F36A] bg-[#C9F36A] text-[#1B2118]"
                    : "border-[#F5F5F0]/20 bg-[#232B1F] text-[#F5F5F0] hover:border-[#C9F36A]/60"
                }`}
              >
                <span className="block font-display text-lg font-bold uppercase leading-none">
                  {session.label}
                </span>
                <span
                  className={`mt-0.5 block text-xs ${
                    active ? "text-[#1B2118]/80" : "text-[#DCE6EB]/75"
                  }`}
                >
                  {session.split}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#F5F5F0]/15 bg-[#232B1F] p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F5F5F0]/15 pb-3">
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight">
                {sessionMeta.label} Log
              </h3>
              <span className="font-mono text-xs text-[#C9F36A] tabular-nums">
                {completedCount}/{exercises.length} exercises completed
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {exercises.map((ex) => {
                const delta = Number((ex.weightKg - ex.prevWeightKg).toFixed(1));
                const volume = Math.round(ex.sets * ex.reps * displayWeight(ex.weightKg));
                return (
                  <div
                    key={ex.id}
                    className={`grid grid-cols-1 items-center gap-3 rounded-xl border p-3 transition-colors sm:grid-cols-12 ${
                      ex.completed
                        ? "border-[#C9F36A]/50 bg-[#1B2118]"
                        : "border-[#F5F5F0]/15 bg-[#1B2118]/60"
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:col-span-5">
                      <button
                        type="button"
                        onClick={() => updateExercise(ex.id, { completed: !ex.completed })}
                        aria-pressed={ex.completed}
                        aria-label={`Mark ${ex.name} as ${
                          ex.completed ? "incomplete" : "completed"
                        }`}
                        className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border transition-colors ${
                          ex.completed
                            ? "border-[#C9F36A] bg-[#C9F36A] text-[#1B2118]"
                            : "border-[#F5F5F0]/30 bg-transparent text-transparent hover:border-[#C9F36A]"
                        }`}
                      >
                        <Check className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#F5F5F0]">
                          {ex.name}
                        </p>
                        <p className="text-xs text-[#DCE6EB]/75">
                          {ex.muscle} · Prev {displayWeight(ex.prevWeightKg)} {unit}
                          {delta > 0 && (
                            <span className="ml-1.5 font-mono text-[#C9F36A]">
                              (+{displayWeight(delta)} {unit})
                            </span>
                          )}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 sm:col-span-5">
                      <label className="block">
                        <span className="block text-[10px] uppercase text-[#DCE6EB]/70">
                          Sets
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={20}
                          value={ex.sets}
                          onChange={(e) =>
                            updateExercise(ex.id, {
                              sets: Math.max(1, Number(e.target.value) || 1),
                            })
                          }
                          className="mt-0.5 w-full rounded-md border border-[#F5F5F0]/20 bg-[#141912] px-2 py-1.5 font-mono text-xs text-[#F5F5F0] tabular-nums"
                        />
                      </label>
                      <label className="block">
                        <span className="block text-[10px] uppercase text-[#DCE6EB]/70">
                          Reps
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={100}
                          value={ex.reps}
                          onChange={(e) =>
                            updateExercise(ex.id, {
                              reps: Math.max(1, Number(e.target.value) || 1),
                            })
                          }
                          className="mt-0.5 w-full rounded-md border border-[#F5F5F0]/20 bg-[#141912] px-2 py-1.5 font-mono text-xs text-[#F5F5F0] tabular-nums"
                        />
                      </label>
                      <label className="block">
                        <span className="block text-[10px] uppercase text-[#DCE6EB]/70">
                          {unit}
                        </span>
                        <input
                          type="number"
                          step="2.5"
                          min={1}
                          value={displayWeight(ex.weightKg)}
                          onChange={(e) => {
                            const val = Math.max(1, Number(e.target.value) || 1);
                            const nextKg =
                              unit === "kg" ? val : Number((val / factor).toFixed(1));
                            updateExercise(ex.id, { weightKg: nextKg });
                          }}
                          className="mt-0.5 w-full rounded-md border border-[#F5F5F0]/20 bg-[#141912] px-2 py-1.5 font-mono text-xs text-[#C9F36A] tabular-nums"
                        />
                      </label>
                    </div>

                    <div className="flex items-center justify-between sm:col-span-2 sm:justify-end">
                      <span className="text-xs text-[#DCE6EB]/70 sm:hidden">Volume</span>
                      <span className="font-mono text-xs font-semibold text-[#DCE6EB] tabular-nums">
                        {volume.toLocaleString()} {unit}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={handleAddExercise}
              className="mt-4 grid grid-cols-1 gap-2 rounded-xl border border-dashed border-[#F5F5F0]/25 bg-[#1B2118]/70 p-3 sm:grid-cols-12"
            >
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Add exercise (e.g., Cable Fly)"
                aria-label="New exercise name"
                className="min-h-[40px] rounded-md border border-[#F5F5F0]/20 bg-[#141912] px-3 text-sm text-[#F5F5F0] placeholder:text-[#DCE6EB]/50 sm:col-span-4"
              />
              <input
                type="number"
                min={1}
                value={newSets}
                onChange={(e) => setNewSets(e.target.value)}
                aria-label="New exercise sets"
                placeholder="Sets"
                className="min-h-[40px] rounded-md border border-[#F5F5F0]/20 bg-[#141912] px-2.5 font-mono text-sm text-[#F5F5F0] sm:col-span-2"
              />
              <input
                type="number"
                min={1}
                value={newReps}
                onChange={(e) => setNewReps(e.target.value)}
                aria-label="New exercise reps"
                placeholder="Reps"
                className="min-h-[40px] rounded-md border border-[#F5F5F0]/20 bg-[#141912] px-2.5 font-mono text-sm text-[#F5F5F0] sm:col-span-2"
              />
              <input
                type="number"
                min={1}
                step="2.5"
                value={newWeight}
                onChange={(e) => setNewWeight(e.target.value)}
                aria-label={`New exercise weight in ${unit}`}
                placeholder={unit}
                className="min-h-[40px] rounded-md border border-[#F5F5F0]/20 bg-[#141912] px-2.5 font-mono text-sm text-[#F5F5F0] sm:col-span-2"
              />
              <button
                type="submit"
                className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1 rounded-md bg-[#C9F36A] px-3 text-xs font-bold uppercase text-[#1B2118] hover:bg-[#bce859] sm:col-span-2"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Add
              </button>
            </form>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#F5F5F0]/15 bg-[#232B1F] p-5 lg:col-span-5">
            <div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#F5F5F0]/15 bg-[#1B2118] p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#DCE6EB]/75">
                    Live Session Volume
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#C9F36A] tabular-nums">
                    {Math.round(totalVolumeKg * factor).toLocaleString()} {unit}
                  </p>
                </div>
                <div className="rounded-xl border border-[#F5F5F0]/15 bg-[#1B2118] p-3.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#DCE6EB]/75">
                    Est. Top Lift 1RM
                  </p>
                  <p className="mt-1 font-mono text-2xl font-bold text-[#F5F5F0] tabular-nums">
                    {Math.round(estimatedOneRmKg * factor)} {unit}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-[#F5F5F0]/15 bg-[#1B2118] p-4">
                <div className="flex items-center justify-between">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#DCE6EB]">
                    <TrendingUp className="h-4 w-4 text-[#C9F36A]" aria-hidden="true" />
                    6-Week Volume Progression
                  </p>
                  <span className="font-mono text-xs text-[#C9F36A]">
                    Live W6 Linked
                  </span>
                </div>

                <svg
                  viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                  className="mt-3 h-40 w-full"
                  role="img"
                  aria-label="Six-week workout volume progression chart"
                >
                  <path d={areaPath} fill="#C9F36A" fillOpacity="0.16" />
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#C9F36A"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {points.map((pt, idx) => (
                    <g key={pt.week}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={idx === points.length - 1 ? 5.5 : 4}
                        fill={idx === points.length - 1 ? "#C9F36A" : "#1B2118"}
                        stroke="#C9F36A"
                        strokeWidth="2.5"
                      />
                      <text
                        x={pt.x}
                        y={svgHeight - 4}
                        textAnchor="middle"
                        fill="#DCE6EB"
                        fontSize="10"
                        fontFamily="monospace"
                      >
                        {pt.week === "W6 (Live)" ? "W6" : pt.week}
                      </text>
                    </g>
                  ))}
                </svg>

                <table
                  className="mt-3 w-full border-collapse text-left font-mono text-[11px] text-[#DCE6EB]/85"
                  aria-label="Weekly strength volume summary"
                >
                  <thead>
                    <tr className="border-b border-[#F5F5F0]/15 text-[#DCE6EB]/60">
                      <th className="py-1 font-medium">Week</th>
                      <th className="py-1 text-right font-medium">Total Volume ({unit})</th>
                    </tr>
                  </thead>
                  <tbody>
                    {chartSeries.map((row) => (
                      <tr key={row.week} className="border-b border-[#F5F5F0]/10 last:border-0">
                        <td className="py-1">{row.week}</td>
                        <td className="py-1 text-right font-semibold text-[#C9F36A] tabular-nums">
                          {Math.round(row.volume * factor).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-xl border border-[#C9F36A]/35 bg-[#C9F36A]/10 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-lg font-bold uppercase text-[#F5F5F0]">
                  Want this full system offline?
                </p>
                <p className="text-xs text-[#DCE6EB]">
                  Get Excel, Google Sheets &amp; PDF versions in the Gym Essentials Bundle.
                </p>
              </div>
              <div className="flex gap-2">
                <a
                  href={bundleUrl}
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#C9F36A] px-4 text-xs font-bold uppercase text-[#1B2118] hover:bg-[#bce859]"
                >
                  Get Bundle · $19
                </a>
                <Link
                  href="/shop"
                  className="inline-flex min-h-[40px] items-center justify-center rounded-lg border border-[#F5F5F0]/25 px-3 text-xs font-semibold text-[#F5F5F0] hover:border-[#C9F36A]"
                >
                  All 3
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
