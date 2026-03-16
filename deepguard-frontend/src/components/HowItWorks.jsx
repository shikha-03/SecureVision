export default function HowItWorks() {

  return (

    <section className="py-20 text-center">

      <h2 className="text-3xl font-bold mb-12">
        How DeepGuard AI Works
      </h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-5xl mx-auto">

        <div className="bg-slate-800 p-8 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">
            1. Upload Media
          </h3>
          <p className="text-slate-400">
            Upload an image or video that you want to verify.
            Our system supports common formats like JPG, PNG, and MP4.
          </p>
        </div>

        <div className="bg-slate-800 p-8 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">
            2. AI Analysis
          </h3>
          <p className="text-slate-400">
            Our deep learning model analyzes facial artifacts,
            lighting inconsistencies, and manipulation patterns.
          </p>
        </div>

        <div className="bg-slate-800 p-8 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">
            3. Detection Result
          </h3>
          <p className="text-slate-400">
            Instantly receive a prediction showing whether
            the media is real or AI-generated.
          </p>
        </div>

      </div>

    </section>

  );

}