import { jsPDF } from "jspdf";

/** Data rendered onto the branded StudioSpace booking receipt. */
export interface InvoiceData {
  invoiceId: string;
  studioName: string;
  location: string;
  date: string;
  timeSlot: string;
  durationHours: number;
  hourlyRate: number;
  securityDeposit: number;
  totalPaid: number;
  status: string;
  clientEmail: string;
}

/** Brand palette — mirrors `app/globals.css` custom properties. */
const AMBER: [number, number, number] = [245, 158, 11]; // --color-electric-amber
const AMBER_TINT: [number, number, number] = [253, 243, 224];
const GREEN: [number, number, number] = [16, 185, 129]; // --color-success
const RED: [number, number, number] = [222, 55, 48]; // --color-error
const INK: [number, number, number] = [24, 24, 24];
const MUTED: [number, number, number] = [115, 115, 115];
const HAIRLINE: [number, number, number] = [226, 226, 226];

const STATUS_COLORS: Record<string, [number, number, number]> = {
  Pending: AMBER,
  Confirmed: GREEN,
  Completed: GREEN,
  Cancelled: RED,
};

/**
 * Derives a stable, human-readable invoice number from the booking's
 * ObjectId (e.g. `6b213b019bdd3e0f2653a8ab` → `INV-9BDD3E0F`).
 */
export function invoiceIdFor(bookingId: string): string {
  const suffix = (bookingId ?? "")
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(-8)
    .toUpperCase();
  return `INV-${suffix || "PENDING"}`;
}

function todayLabel(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/**
 * Generates and downloads a one-page **StudioSpace Booking Receipt** PDF
 * via `jspdf` — invoice ID, studio, slot, pricing breakdown, status, and
 * the client's email, laid out with the StudioSpace amber brand header.
 */
export function generateBookingInvoicePdf(data: InvoiceData): void {
  const doc = new jsPDF({ unit: "mm", format: "a4" }); // 210 × 297 mm

  const pageW = 210;
  const margin = 16;
  const contentW = pageW - margin * 2; // 178 mm
  const labelX = margin;
  const valueX = 74;
  const valueW = pageW - margin - valueX; // 120 mm

  // ---------- Branded header band ----------
  doc.setFillColor(...AMBER);
  doc.rect(0, 0, pageW, 30, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("StudioSpace", margin, 20);
  doc.setFontSize(10);
  doc.text("BOOKING RECEIPT", pageW - margin, 18, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text("studio bookings made simple", pageW - margin, 23.5, {
    align: "right",
  });

  // ---------- Invoice meta ----------
  let y = 42;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  doc.text("INVOICE", margin, y);
  doc.text("ISSUED", pageW - margin, y, { align: "right" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.setTextColor(...INK);
  doc.text(data.invoiceId, margin, y + 5.5);
  doc.setFontSize(10);
  doc.text(todayLabel(), pageW - margin, y + 5.5, { align: "right" });
  y += 15;

  // ---------- Section rule ----------
  doc.setDrawColor(...AMBER);
  doc.setLineWidth(0.6);
  doc.line(margin, y, pageW - margin, y);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(...AMBER);
  doc.text("BOOKING DETAILS", margin, y + 5.5);
  y += 13;

  // ---------- Detail rows ----------
  const rows: Array<[string, string, "normal" | "bold"]> = [
    ["Invoice ID", data.invoiceId, "normal"],
    ["Studio Name", data.studioName, "normal"],
    ["Location", data.location, "normal"],
    ["Shoot Date", data.date, "normal"],
    ["Time Slot", data.timeSlot, "normal"],
    ["Duration", `${data.durationHours} hours`, "normal"],
    ["Hourly Rate", `$${data.hourlyRate}/hr`, "normal"],
    ["Refundable Security Deposit", `$${data.securityDeposit}`, "normal"],
    ["Total Paid", `$${data.totalPaid}`, "bold"],
    ["Status", data.status, "bold"],
    ["Client Email", data.clientEmail, "normal"],
  ];

  for (const [label, value, weight] of rows) {
    const lines = doc.splitTextToSize(value, valueW) as string[];
    const rowH = Math.max(8, 4.7 * lines.length + 4);

    if (label === "Total Paid") {
      doc.setFillColor(...AMBER_TINT);
      doc.rect(margin - 2.5, y - 4.6, contentW + 5, rowH - 0.8, "F");
    }

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(...MUTED);
    doc.text(label, labelX, y);

    doc.setFont("helvetica", weight);
    doc.setFontSize(label === "Total Paid" ? 12 : 10);
    doc.setTextColor(
      ...(label === "Status"
        ? (STATUS_COLORS[data.status] ?? AMBER)
        : INK)
    );
    doc.text(lines, valueX, y);

    y += rowH;
  }

  // ---------- Footer ----------
  y += 7;
  doc.setDrawColor(...HAIRLINE);
  doc.setLineWidth(0.3);
  doc.line(margin, y, pageW - margin, y);

  y += 6.5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(...INK);
  doc.text("Thank you for booking with StudioSpace.", margin, y);

  y += 5;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...MUTED);
  const finePrint = doc.splitTextToSize(
    "Keep this receipt for your records. The refundable security deposit is returned after the shoot once the studio is inspected. Questions or changes? Manage this reservation from the My Bookings page.",
    contentW
  ) as string[];
  doc.text(finePrint, margin, y);

  doc.save(`StudioSpace-${data.invoiceId}.pdf`);
}
