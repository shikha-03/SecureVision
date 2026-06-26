export default function ResultPanel({ result, error, analyzing, realPercent, fakePercent }) {
  const confidence = result ? Math.round(result.confidence * 100) : 0;
  const prediction = analyzing ? "Analyzing..." : result?.prediction || "Waiting for upload...";

  return (
    <div className="glass-card rounded-3xl p-6">
      <h2 className="font-display text-2xl font-bold">Detection Result</h2>
      <p className="mt-2 text-on-surface-variant">Real/fake prediction with confidence scoring from the backend model.</p>

      <div className="my-8 grid place-items-center">
        <div className="grid h-36 w-36 place-items-center rounded-full border-[12px] border-surface-container-high bg-white">
          <div className="text-center">
            <p className="text-3xl font-extrabold text-on-surface">{analyzing ? "..." : `${confidence}%`}</p>
            <p className={`mt-1 text-sm font-bold ${result?.prediction === "Fake" ? "text-error" : "text-primary"}`}>{prediction}</p>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        <Meter label={`${realPercent}% REAL`} value={realPercent} tone="bg-emerald-500" />
        <Meter label={`${fakePercent}% FAKE`} value={fakePercent} tone="bg-error" />
      </div>

      {result?.frames_analyzed && (
        <p className="mt-5 rounded-2xl bg-surface-container px-4 py-3 text-sm font-semibold text-on-surface-variant">
          Frames analyzed: {result.frames_analyzed}
        </p>
      )}

      {error && (
        <p className="mt-5 rounded-2xl border border-error/20 bg-red-50 px-4 py-3 text-sm font-semibold text-error">
          {error}
        </p>
      )}
    </div>
  );
}

function Meter({ label, value, tone }) {
  return (
    <div>
      <div className="mb-2 flex justify-between text-sm font-bold">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-surface-container">
        <div className={`h-full rounded-full ${tone} transition-all duration-500`} style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
