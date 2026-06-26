import { jsPDF } from "jspdf";

export default function ReportPanel({ activeTab, setActiveTab, report, jsonData }) {
  function downloadReport() {
    if (!report) return;

    const doc = new jsPDF();
    let y = 20;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("SECUREVISION", 20, y);
    y += 15;

    doc.setFontSize(16);
    doc.text("Deepfake Analysis Report", 20, y);
    y += 20;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);

    [
      `Analysis Result: ${report.prediction}`,
      `Confidence Score: ${report.confidence}`,
      `Detection Time: ${report.analysisTime}`,
      `Generated Time: ${report.generatedTime}`,
      `Media Type: ${report.mediaType}`,
      `Risk Level: ${report.riskLevel}`,
      `File Name: ${report.fileName}`,
      `File Size: ${report.fileSize}`,
      `Format: ${report.format}`,
    ].forEach((line) => {
      doc.text(line, 20, y);
      y += 9;
    });

    y += 5;
    doc.setFont("helvetica", "bold");
    doc.text("Final Conclusion", 20, y);
    y += 10;
    doc.setFont("helvetica", "normal");
    doc.text(doc.splitTextToSize(report.conclusion, 170), 20, y);
    doc.save("SecureVision_Report.pdf");
  }

  return (
    <div className="rounded-3xl border border-outline-variant/30 bg-white p-6">
      <div className="mb-5 flex flex-wrap gap-2 border-b border-outline-variant/30 pb-3">
        <TabButton label="Simple" active={activeTab === "simple"} onClick={() => setActiveTab("simple")} />
        <TabButton label="Report" active={activeTab === "report"} onClick={() => setActiveTab("report")} />
        <TabButton label="JSON" active={activeTab === "json"} onClick={() => setActiveTab("json")} />
      </div>

      {activeTab === "simple" && (
        <p className="text-on-surface-variant">
          Upload media to generate a SecureVision report. Results update automatically after backend analysis.
        </p>
      )}

      {activeTab === "report" && (
        report ? (
          <div className="space-y-5">
            <div className="grid gap-3 md:grid-cols-2">
              <ReportItem label="Prediction" value={report.prediction} />
              <ReportItem label="Confidence" value={report.confidence} />
              <ReportItem label="Risk Level" value={report.riskLevel} />
              <ReportItem label="Media Type" value={report.mediaType} />
              <ReportItem label="File Name" value={report.fileName} />
              <ReportItem label="File Size" value={report.fileSize} />
              <ReportItem label="Format" value={report.format} />
              <ReportItem label="Generated" value={report.generatedTime} />
            </div>
            <div className="rounded-2xl bg-surface-container-low p-5">
              <h3 className="mb-2 font-display text-xl font-bold">Final Conclusion</h3>
              <p className="text-on-surface-variant">{report.conclusion}</p>
            </div>
            <button
              type="button"
              onClick={downloadReport}
              className="rounded-full bg-primary px-5 py-3 font-bold text-white transition hover:bg-primary-container"
            >
              Download PDF Report
            </button>
          </div>
        ) : (
          <p className="text-on-surface-variant">Please upload and analyze media first.</p>
        )
      )}

      {activeTab === "json" && (
        jsonData ? (
          <pre className="max-h-[420px] overflow-auto rounded-2xl bg-slate-950 p-5 text-sm text-blue-100">
            {JSON.stringify(jsonData, null, 2)}
          </pre>
        ) : (
          <p className="text-on-surface-variant">Please upload and analyze media first.</p>
        )
      )}
    </div>
  );
}

function TabButton({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-bold transition ${active ? "bg-primary text-white" : "bg-surface-container text-primary hover:bg-surface-container-high"}`}
    >
      {label}
    </button>
  );
}

function ReportItem({ label, value }) {
  return (
    <div className="rounded-2xl bg-surface-container-low p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-on-surface-variant">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}
