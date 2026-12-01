export function downloadTrackerSample(filename: string, productTitle: string) {
  const isCsvOrSheet =
    filename.endsWith(".xlsx") || filename.endsWith(".csv");
  const content = isCsvOrSheet
    ? [
        "Date,Split,Exercise,Muscle Group,Set,Reps,Weight_kg,Volume_kg,Notes",
        "2026-11-27,Push A,Barbell Bench Press,Chest,4,6,87.5,2100,Clean bar speed",
        "2026-11-27,Push A,Incline DB Press,Upper Chest,3,10,32.5,975,2 RIR",
        "2026-11-27,Push A,Overhead Barbell Press,Shoulders,3,8,52.5,1260,Brace tight",
        "2026-11-27,Push A,Cable Lateral Raise,Side Delts,4,14,10,560,Controlled eccentric",
      ].join("\n")
    : [
        `RepForge Digital Deliverable — ${productTitle}`,
        `File: ${filename}`,
        "Generated: RepForge Storefront Preview",
        "",
        "Quick Start:",
        "1. Open in Microsoft Excel, Google Sheets, or your preferred PDF reader.",
        "2. Select your unit preference (kg or lbs) on the Setup tab.",
        "3. Record your working sets, reps, and weights each session.",
        "",
        "Train with intention — https://repforge.example",
      ].join("\n");

  const downloadName = filename.endsWith(".xlsx")
    ? filename.replace(/\.xlsx$/, "-template.csv")
    : filename;

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = downloadName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
