export default function FAQ(){

  return(

    <section className="py-20 text-center">

      <h2 className="text-3xl font-bold mb-10">
        Frequently Asked Questions
      </h2>

      <div className="max-w-3xl mx-auto space-y-6 text-left">

        <div className="bg-slate-800 p-6 rounded-lg">
          <h3 className="font-semibold mb-2">
            What is deepfake detection?
          </h3>
          <p className="text-slate-400">
            Deepfake detection uses AI models to identify whether
            an image or video has been manipulated using
            generative techniques.
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-lg">
          <h3 className="font-semibold mb-2">
            Is my data stored?
          </h3>
          <p className="text-slate-400">
            No. Uploaded media is processed temporarily
            and not stored permanently.
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-lg">
          <h3 className="font-semibold mb-2">
            How accurate is the detection?
          </h3>
          <p className="text-slate-400">
            Our model is trained on thousands of real and
            manipulated images to achieve high detection accuracy.
          </p>
        </div>

      </div>

    </section>

  )

}