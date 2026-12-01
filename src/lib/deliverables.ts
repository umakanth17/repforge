import ExcelJS from "exceljs";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

function styleHeaderRow(row: ExcelJS.Row) {
  row.height = 24;
  row.eachCell((cell) => {
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF1B2118" },
    };
    cell.font = {
      bold: true,
      color: { argb: "FFC9F36A" },
      size: 11,
    };
    cell.alignment = { vertical: "middle", horizontal: "left" };
  });
}

function addBrandBanner(sheet: ExcelJS.Worksheet, title: string, subtitle: string) {
  sheet.mergeCells("A1:H1");
  const banner = sheet.getCell("A1");
  banner.value = `REPFORGE — ${title.toUpperCase()}`;
  banner.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FF1B2118" },
  };
  banner.font = { bold: true, size: 14, color: { argb: "FFC9F36A" } };
  banner.alignment = { vertical: "middle", horizontal: "left" };
  sheet.getRow(1).height = 30;

  sheet.mergeCells("A2:H2");
  const sub = sheet.getCell("A2");
  sub.value = `${subtitle} | Train with intention.`;
  sub.fill = {
    type: "pattern",
    pattern: "solid",
    fgColor: { argb: "FFDCE6EB" },
  };
  sub.font = { italic: true, size: 10, color: { argb: "FF1B2118" } };
  sheet.getRow(2).height = 20;
}

export async function generateWorkbookBuffer(
  productId: string,
  filename: string
): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = "RepForge";
  workbook.created = new Date();

  const logSheet = workbook.addWorksheet("Workout Log");
  addBrandBanner(
    logSheet,
    filename.replace(/\.xlsx$/, ""),
    "Log sets, reps & weights. Volume and Est. 1RM calculate automatically."
  );

  logSheet.columns = [
    { key: "date", width: 14 },
    { key: "split", width: 14 },
    { key: "exercise", width: 26 },
    { key: "sets", width: 10 },
    { key: "reps", width: 10 },
    { key: "weight", width: 14 },
    { key: "volume", width: 16 },
    { key: "oneRm", width: 16 },
  ];

  const headerRow = logSheet.addRow([
    "Date",
    "Split",
    "Exercise",
    "Sets",
    "Reps",
    "Weight (kg)",
    "Volume (kg)",
    "Est. 1RM (kg)",
  ]);
  styleHeaderRow(headerRow);

  const sampleRows: [string, string, string, number, number, number][] = [
    ["2026-11-24", "Push A", "Barbell Bench Press", 4, 6, 87.5],
    ["2026-11-24", "Push A", "Incline DB Press", 3, 10, 32.5],
    ["2026-11-24", "Push A", "Overhead Barbell Press", 3, 8, 52.5],
    ["2026-11-25", "Pull A", "Weighted Pull-Ups", 4, 8, 85],
    ["2026-11-25", "Pull A", "Chest-Supported Row", 3, 10, 70],
    ["2026-11-27", "Lower A", "Back Squat", 4, 5, 125],
    ["2026-11-27", "Lower A", "Romanian Deadlift", 3, 8, 110],
  ];

  sampleRows.forEach((data, idx) => {
    const rowNum = 4 + idx;
    const row = logSheet.addRow([
      data[0],
      data[1],
      data[2],
      data[3],
      data[4],
      data[5],
      { formula: `D${rowNum}*E${rowNum}*F${rowNum}` },
      { formula: `ROUND(F${rowNum}*(1+E${rowNum}/30),1)` },
    ]);
    row.getCell(7).numFmt = "#,##0";
    row.getCell(8).numFmt = "0.0";
  });

  if (
    productId === "prod_progress_tracker" ||
    productId === "prod_gym_essentials_bundle"
  ) {
    const prSheet = workbook.addWorksheet("PR & Progress Summary");
    addBrandBanner(
      prSheet,
      "Personal Best & Volume Summary",
      "Track weekly tonnage progression and top lifts."
    );
    prSheet.columns = [
      { width: 24 },
      { width: 16 },
      { width: 18 },
      { width: 18 },
      { width: 22 },
      { width: 16 },
      { width: 16 },
      { width: 16 },
    ];
    const prHeader = prSheet.addRow([
      "Movement",
      "Starting 1RM",
      "Current Best 1RM",
      "Gain (kg)",
      "Target 12-Week Goal",
    ]);
    styleHeaderRow(prHeader);
    [
      ["Barbell Bench Press", 95, 105, "=C4-B4", 115],
      ["Back Squat", 132.5, 145.8, "=C5-B5", 160],
      ["Romanian Deadlift", 120, 139.3, "=C6-B6", 150],
      ["Overhead Press", 58, 66.5, "=C7-B7", 72.5],
    ].forEach((r, idx) => {
      const rowNum = 4 + idx;
      prSheet.addRow([r[0], r[1], r[2], { formula: `C${rowNum}-B${rowNum}` }, r[4]]);
    });
  }

  if (productId === "prod_gym_essentials_bundle" || filename.includes("Habit")) {
    const habitSheet = workbook.addWorksheet("Daily Habit & Goals");
    addBrandBanner(
      habitSheet,
      "Daily Habit & Goal Planner",
      "Monitor sleep, hydration, steps, protein, and weekly workout consistency."
    );
    habitSheet.columns = [
      { width: 14 },
      { width: 16 },
      { width: 14 },
      { width: 14 },
      { width: 14 },
      { width: 14 },
      { width: 16 },
      { width: 18 },
    ];
    const hHeader = habitSheet.addRow([
      "Day",
      "Workout Done",
      "Steps",
      "Water (L)",
      "Sleep (hrs)",
      "Protein (g)",
      "Daily Score",
    ]);
    styleHeaderRow(hHeader);
    ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].forEach(
      (day, idx) => {
        const rowNum = 4 + idx;
        habitSheet.addRow([
          day,
          idx < 5 ? 1 : 0,
          9500,
          3.0,
          7.5,
          150,
          { formula: `IF(B${rowNum}=1,"ON TRACK","REST DAY")` },
        ]);
      }
    );
  }

  const plannerSheet = workbook.addWorksheet("Weekly Split Planner");
  addBrandBanner(
    plannerSheet,
    "Weekly Training Split",
    "Assign primary lifts and target rep ranges for each training day."
  );
  plannerSheet.columns = [
    { width: 16 },
    { width: 22 },
    { width: 28 },
    { width: 18 },
    { width: 18 },
    { width: 18 },
    { width: 18 },
    { width: 18 },
  ];
  const pHeader = plannerSheet.addRow([
    "Day",
    "Session Focus",
    "Primary Compound Lift",
    "Target Sets x Reps",
  ]);
  styleHeaderRow(pHeader);
  [
    ["Monday", "Push A", "Barbell Bench Press", "4 x 6"],
    ["Tuesday", "Pull A", "Weighted Pull-Ups", "4 x 8"],
    ["Wednesday", "Active Recovery", "Steps + Mobility", "30 mins"],
    ["Thursday", "Lower A", "Back Squat", "4 x 5"],
    ["Friday", "Upper B", "Overhead Barbell Press", "3 x 8"],
  ].forEach((r) => plannerSheet.addRow(r));

  const arrayBuffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(arrayBuffer);
}

export async function generatePrintablePdfBuffer(
  productTitle: string,
  filename: string
): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([612, 792]);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const dark = rgb(0.106, 0.129, 0.094); // #1B2118
  const lime = rgb(0.788, 0.953, 0.416); // #C9F36A
  const ice = rgb(0.863, 0.902, 0.922); // #DCE6EB
  const border = rgb(0.839, 0.867, 0.824);

  // Header bar
  page.drawRectangle({ x: 0, y: 710, width: 612, height: 82, color: dark });
  page.drawRectangle({ x: 36, y: 734, width: 28, height: 28, color: lime });
  page.drawText("R", { x: 44, y: 741, size: 18, font: fontBold, color: dark });
  page.drawText(`REPFORGE — ${productTitle.toUpperCase()}`, {
    x: 76,
    y: 749,
    size: 16,
    font: fontBold,
    color: lime,
  });
  page.drawText(`Printable Training Sheet (${filename}) | Train with intention.`, {
    x: 76,
    y: 731,
    size: 10,
    font: fontReg,
    color: ice,
  });

  // Session Metadata boxes
  page.drawRectangle({
    x: 36,
    y: 654,
    width: 540,
    height: 38,
    color: ice,
  });
  page.drawText("DATE: ____ / ____ / ______     SPLIT: ______________________     BODYWEIGHT: ________", {
    x: 48,
    y: 669,
    size: 10,
    font: fontBold,
    color: dark,
  });

  // Table Header
  let y = 616;
  page.drawRectangle({ x: 36, y, width: 540, height: 24, color: dark });
  page.drawText("EXERCISE", { x: 46, y: y + 7, size: 9, font: fontBold, color: lime });
  page.drawText("SET 1", { x: 245, y: y + 7, size: 9, font: fontBold, color: lime });
  page.drawText("SET 2", { x: 310, y: y + 7, size: 9, font: fontBold, color: lime });
  page.drawText("SET 3", { x: 375, y: y + 7, size: 9, font: fontBold, color: lime });
  page.drawText("SET 4", { x: 440, y: y + 7, size: 9, font: fontBold, color: lime });
  page.drawText("NOTES", { x: 505, y: y + 7, size: 9, font: fontBold, color: lime });

  for (let i = 0; i < 12; i++) {
    y -= 36;
    page.drawRectangle({
      x: 36,
      y,
      width: 540,
      height: 36,
      borderColor: border,
      borderWidth: 1,
    });
    page.drawText(`${i + 1}.`, { x: 44, y: y + 14, size: 9, font: fontReg, color: dark });
    [240, 305, 370, 435, 500].forEach((colX) => {
      page.drawLine({
        start: { x: colX, y },
        end: { x: colX, y: y + 36 },
        thickness: 0.75,
        color: border,
      });
    });
  }

  // Footer
  page.drawText("WEEKLY PROGRESS & READINESS NOTES:", {
    x: 36,
    y: 132,
    size: 10,
    font: fontBold,
    color: dark,
  });
  page.drawRectangle({
    x: 36,
    y: 56,
    width: 540,
    height: 68,
    borderColor: border,
    borderWidth: 1,
  });
  page.drawText("RepForge International Digital Gym Trackers — Plan your workouts. Track your progress.", {
    x: 36,
    y: 30,
    size: 8.5,
    font: fontReg,
    color: dark,
  });

  const bytes = await pdfDoc.save();
  return Buffer.from(bytes);
}

export function generateGuideTextBuffer(
  productTitle: string,
  filename: string
): Buffer {
  const lines = [
    `REPFORGE — ${productTitle.toUpperCase()}`,
    `File: ${filename}`,
    "============================================================",
    "",
    "GOOGLE SHEETS SETUP:",
    "1. Upload the included .xlsx file from your order to Google Drive.",
    "2. Right-click the file -> Open with -> Google Sheets.",
    "3. Click File -> Save as Google Sheets to enable mobile offline mode.",
    "",
    "QUICK-START CHECKLIST:",
    "- Pick your unit preference (kg or lbs) in the Workout Log header.",
    "- Fill in your 3-to-6 day split on the Weekly Split Planner tab.",
    "- Record every working set, rep count, and load; volume & 1RM update automatically.",
    "",
    "Support: support@repforge.fit | Train with intention.",
  ];
  return Buffer.from(lines.join("\n"), "utf8");
}
