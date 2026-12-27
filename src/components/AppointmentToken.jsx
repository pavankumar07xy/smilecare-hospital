import { useState } from "react";
import { Ticket, Download } from "lucide-react";

export default function AppointmentToken({ appointment }) {
  const [token, setToken] = useState(null);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState("");

  const generateToken = () => {
    setToken({
      reference: `SC-${appointment.id.replace("APT-", "").replaceAll("-", "").slice(0, 10).toUpperCase()}`,
      issuedAt: new Date().toLocaleString("en-IN"),
    });
  };

  const downloadPDF = async () => {
    if (!token || downloading) return;
    setDownloading(true);
    setError("");
    try {
      const { jsPDF } = await import("jspdf");
      const pdf = new jsPDF({ unit: "mm", format: "a5" });
      const width = pdf.internal.pageSize.getWidth();
      pdf.setFillColor(8, 125, 116);
      pdf.rect(0, 0, width, 35, "F");
      pdf.setTextColor(255, 255, 255);
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(23);
      pdf.text("SmileCare", width / 2, 17, { align: "center" });
      pdf.setFontSize(10);
      pdf.text("Demo Appointment Token", width / 2, 27, { align: "center" });
      pdf.setTextColor(8, 125, 116);
      pdf.setFontSize(21);
      pdf.text(token.reference, width / 2, 51, { align: "center" });
      let y = 65;
      const details = [
        ["Request", appointment.id],
        ["Name", appointment.patient],
        ["Phone", appointment.phone],
        ["Department", appointment.department],
        ["Doctor", appointment.doctor],
        ["Preferred Date", appointment.date],
        ["Preferred Time", appointment.time],
        ["Status", appointment.status],
        ["Generated", token.issuedAt],
      ];
      for (const [label, value] of details) {
        pdf.setFontSize(10);
        pdf.setFont("helvetica", "normal");
        const lines = pdf.splitTextToSize(String(value), width - 65);
        const rowHeight = Math.max(11, lines.length * 5 + 5);
        if (y + rowHeight > 180) { pdf.addPage(); y = 20; }
        pdf.setTextColor(100, 115, 120);
        pdf.text(label, 13, y);
        pdf.setTextColor(20, 45, 50);
        pdf.text(lines, 53, y);
        y += rowHeight;
      }
      if (y > 178) { pdf.addPage(); y = 20; }
      pdf.setFontSize(8);
      pdf.text("DEMO ONLY - NOT A CONFIRMED APPOINTMENT OR QUEUE POSITION", 13, y + 8);
      pdf.save(`SmileCare-Token-${token.reference}.pdf`);
    } catch {
      setError("Unable to download the PDF. Please try again.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section className="optional-appointment-token" aria-labelledby="optional-token-title">
      <h3 id="optional-token-title">Need an appointment token?</h3>
      <p>Your request is already saved. Generating a token is optional.</p>
      {!token ? (
        <button type="button" className="btn btn-outline" onClick={generateToken}>
          <Ticket size={18} /> Generate My Token
        </button>
      ) : (
        <>
          <div className="token-number" role="status">
            <span>YOUR TOKEN REFERENCE</span>
            <strong>{token.reference}</strong>
          </div>
          <p>This demo token is a receipt for your request, not a confirmed appointment or queue position.</p>
          <button type="button" className="btn btn-primary" onClick={downloadPDF} disabled={downloading}>
            <Download size={18} /> {downloading ? "Preparing PDF…" : "Download Token (PDF)"}
          </button>
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </section>
  );
}
