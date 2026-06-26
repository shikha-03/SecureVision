export default function Hero({ onStart }) {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-32 md:px-10">
      <div className="mx-auto grid max-w-container-max items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="mb-4 inline-flex rounded-full bg-surface-container px-4 py-2 text-sm font-bold text-primary">
            AI Deepfake Detection & Forensic Intelligence
          </p>
          <h1 className="font-display text-5xl font-extrabold leading-tight tracking-normal md:text-6xl">
            Detect manipulated media with <span className="text-gradient">SecureVision</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-on-surface-variant">
            Upload an image or video and get a real/fake prediction, confidence score, technical report, JSON output, and PDF summary powered by your trained EfficientNet model.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onStart}
              className="rounded-full bg-primary px-6 py-3 font-bold text-white transition hover:bg-primary-container"
            >
              Analyze Media
            </button>
            <a
              href="#features"
              className="rounded-full bg-surface-container px-6 py-3 font-bold text-primary transition hover:bg-surface-container-high"
            >
              View Features
            </a>
          </div>
        </div>
        <div className="relative">
          <img
            src="/screen.png"
            alt="SecureVision interface preview"
            className="aspect-[4/3] w-full rounded-3xl border border-outline-variant/30 object-cover soft-shadow"
          />
        </div>
      </div>
    </section>
  );
}
