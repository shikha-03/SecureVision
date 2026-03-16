import { useState } from "react";

export default function App() {

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFile = (f) => {
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setResult(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFile(e.dataTransfer.files[0]);
  };

  const analyze = async () => {

    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);

    const endpoint = file.type.startsWith("image")
      ? "http://127.0.0.1:8000/predict/image"
      : "http://127.0.0.1:8000/predict/video";

    const res = await fetch(endpoint, {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    setResult(data);
    setLoading(false);
  };

  const reset = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
  };

  return (

    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white flex flex-col items-center justify-center px-6">

      <h1 className="text-5xl font-bold mb-2">DeepGuard AI</h1>

      <p className="text-slate-400 mb-10">
        Detect deepfake images and videos instantly
      </p>

      {!file && (

        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border border-slate-600 rounded-xl bg-slate-900/60 backdrop-blur p-12 w-full max-w-xl text-center shadow-xl"
        >

          <p className="text-lg mb-6">
            Drag & Drop Image or Video
          </p>

          <input
            type="file"
            onChange={(e) => handleFile(e.target.files[0])}
            className="mx-auto block"
          />

          <p className="text-sm text-slate-400 mt-4">
            Supported: JPG, PNG, MP4
          </p>

        </div>

      )}

      {preview && (

        <div className="bg-slate-900/70 backdrop-blur p-6 rounded-xl w-full max-w-xl shadow-lg">

          <h2 className="text-xl font-semibold mb-4">
            Preview
          </h2>

          {file.type.startsWith("image") ? (
            <img src={preview} className="rounded-lg"/>
          ) : (
            <video src={preview} controls className="rounded-lg w-full"/>
          )}

          <button
            onClick={analyze}
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 transition py-3 rounded-lg text-lg"
          >
            {loading ? "Analyzing..." : "Analyze Deepfake"}
          </button>

          {result && (

            <div className="mt-6 bg-slate-800 p-5 rounded-lg">

              <h3 className="mb-3 text-lg">
                Detection Result
              </h3>

              <div className="flex items-center gap-3">

                <span
                  className={`px-3 py-1 rounded font-bold ${
                    result.prediction === "Fake"
                      ? "bg-red-500"
                      : "bg-green-500"
                  }`}
                >
                  {result.prediction.toUpperCase()}
                </span>

                <span>
                  {(result.confidence * 100).toFixed(2)}% confidence
                </span>

              </div>

              <div className="mt-3 w-full bg-slate-600 rounded h-3">

                <div
                  className={`h-3 rounded ${
                    result.prediction === "Fake"
                      ? "bg-red-500"
                      : "bg-green-500"
                  }`}
                  style={{
                    width: `${result.confidence * 100}%`
                  }}
                />

              </div>

              {result.frames_analyzed && (

                <p className="mt-3 text-sm text-slate-400">
                  Frames analyzed: {result.frames_analyzed}
                </p>

              )}

              <button
                onClick={reset}
                className="mt-4 bg-slate-600 hover:bg-slate-700 px-4 py-2 rounded"
              >
                Analyze Another File
              </button>

            </div>

          )}

        </div>

      )}

      <p className="mt-10 text-slate-500 text-sm">
        Powered by PyTorch • FastAPI • React
      </p>

    </div>

  );
}