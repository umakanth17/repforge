import { Product } from "@/lib/products";

export function ProductPreviewVisual({
  variant,
  compact = false,
}: {
  variant: Product["previewVariant"];
  compact?: boolean;
}) {
  if (variant === "workout-log") {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[#D6DDD2] bg-[#F5F5F0] p-4 text-[#1B2118]">
        <div className="flex items-center justify-between border-b border-[#D6DDD2] pb-2.5">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#4A5445]">
              SHEET 01 · WORKOUT LOG
            </p>
            <p className="font-display text-lg font-bold uppercase leading-tight">
              Push Day A — Hypertrophy
            </p>
          </div>
          <span className="rounded bg-[#1B2118] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#C9F36A]">
            XLSX · PDF
          </span>
        </div>

        <div className="mt-3 space-y-1.5 font-mono text-[11px]">
          <div className="grid grid-cols-12 gap-2 px-2 text-[10px] font-semibold uppercase text-[#4A5445]">
            <span className="col-span-6">Exercise</span>
            <span className="col-span-2 text-right">Sets</span>
            <span className="col-span-2 text-right">Reps</span>
            <span className="col-span-2 text-right">Kg</span>
          </div>
          {[
            ["Bench Press", "4", "6", "87.5"],
            ["Incline DB Press", "3", "10", "32.5"],
            ["Seated OHP", "3", "8", "52.5"],
            ...(!compact ? [["Lateral Raise", "4", "15", "10.0"]] : []),
          ].map(([name, sets, reps, kg]) => (
            <div
              key={name}
              className="grid grid-cols-12 items-center gap-2 rounded-md border border-[#D6DDD2] bg-white px-2.5 py-1.5 tabular-nums"
            >
              <span className="col-span-6 truncate font-sans text-xs font-semibold">
                {name}
              </span>
              <span className="col-span-2 text-right">{sets}</span>
              <span className="col-span-2 text-right">{reps}</span>
              <span className="col-span-2 rounded bg-[#C9F36A]/45 px-1 text-right font-bold">
                {kg}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "progress-tracker") {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[#1B2118]/15 bg-[#1B2118] p-4 text-[#F5F5F0]">
        <div className="flex items-center justify-between border-b border-[#F5F5F0]/15 pb-2.5">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C9F36A]">
              ANALYTICS · PR &amp; VOLUME
            </p>
            <p className="font-display text-lg font-bold uppercase leading-tight">
              Strength Curve · 6 Weeks
            </p>
          </div>
          <span className="rounded bg-[#C9F36A] px-2 py-0.5 font-mono text-[10px] font-bold text-[#1B2118]">
            +14.2% PR
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          <div className="rounded-lg border border-[#F5F5F0]/15 bg-[#F5F5F0]/5 p-2">
            <p className="text-[10px] uppercase text-[#DCE6EB]/75">Squat 1RM</p>
            <p className="font-mono text-sm font-bold text-[#C9F36A] tabular-nums">
              146 kg
            </p>
          </div>
          <div className="rounded-lg border border-[#F5F5F0]/15 bg-[#F5F5F0]/5 p-2">
            <p className="text-[10px] uppercase text-[#DCE6EB]/75">Bench 1RM</p>
            <p className="font-mono text-sm font-bold text-[#F5F5F0] tabular-nums">
              105 kg
            </p>
          </div>
          <div className="rounded-lg border border-[#F5F5F0]/15 bg-[#F5F5F0]/5 p-2">
            <p className="text-[10px] uppercase text-[#DCE6EB]/75">Weekly Vol</p>
            <p className="font-mono text-sm font-bold text-[#DCE6EB] tabular-nums">
              18.7 t
            </p>
          </div>
        </div>

        <div className="mt-3 rounded-lg border border-[#F5F5F0]/10 bg-[#141912] p-2.5">
          <svg
            viewBox="0 0 240 64"
            className="h-14 w-full"
            role="img"
            aria-label="Sample 6-week progressive overload line chart"
          >
            <path
              d="M10 52 L54 44 L98 38 L142 30 L186 20 L230 10 L230 60 L10 60 Z"
              fill="#C9F36A"
              fillOpacity="0.18"
            />
            <path
              d="M10 52 L54 44 L98 38 L142 30 L186 20 L230 10"
              fill="none"
              stroke="#C9F36A"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              [10, 52],
              [54, 44],
              [98, 38],
              [142, 30],
              [186, 20],
              [230, 10],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={cy}
                r="3.2"
                fill="#1B2118"
                stroke="#C9F36A"
                strokeWidth="2"
              />
            ))}
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-[#1B2118]/15 bg-[#DCE6EB] p-4 text-[#1B2118]">
      <div className="flex items-center justify-between border-b border-[#1B2118]/15 pb-2.5">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#4A5445]">
            FLAGSHIP SUITE · 6 MODULES
          </p>
          <p className="font-display text-lg font-bold uppercase leading-tight">
            Gym Essentials Bundle
          </p>
        </div>
        <span className="rounded bg-[#1B2118] px-2 py-0.5 font-mono text-[10px] font-bold text-[#C9F36A]">
          ALL FORMATS
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        {[
          { label: "Workout Log", value: "Daily Splits" },
          { label: "Progress PRs", value: "Auto 1RM" },
          { label: "Habit Tracker", value: "92% Streak" },
          { label: "12-Wk Goals", value: "3 Active" },
        ].map((tile) => (
          <div
            key={tile.label}
            className="rounded-lg border border-[#1B2118]/10 bg-white p-2.5"
          >
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#4A5445]">
              {tile.label}
            </p>
            <p className="mt-0.5 font-display text-base font-bold text-[#1B2118]">
              {tile.value}
            </p>
          </div>
        ))}
      </div>

      {!compact && (
        <div className="mt-2.5 flex items-center justify-between rounded-lg bg-[#1B2118] px-3 py-2 text-xs text-[#F5F5F0]">
          <span>Monthly Progress Summary</span>
          <span className="rounded bg-[#C9F36A] px-2 py-0.5 font-mono text-[11px] font-bold text-[#1B2118]">
            READY TO TRAIN
          </span>
        </div>
      )}
    </div>
  );
}
