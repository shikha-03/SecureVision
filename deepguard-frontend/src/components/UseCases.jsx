export default function UseCases(){

  return(

    <section className="py-20 bg-slate-950 text-center">

      <h2 className="text-3xl font-bold mb-12">
        Real World Use Cases
      </h2>

      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

        <div className="bg-slate-800 p-8 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">
            Social Media Verification
          </h3>
          <p className="text-slate-400">
            Detect manipulated images circulating
            on social media platforms.
          </p>
        </div>

        <div className="bg-slate-800 p-8 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">
            Hiring Verification
          </h3>
          <p className="text-slate-400">
            Verify candidate profile images
            and prevent identity fraud.
          </p>
        </div>

        <div className="bg-slate-800 p-8 rounded-xl">
          <h3 className="text-xl font-semibold mb-4">
            Scam Prevention
          </h3>
          <p className="text-slate-400">
            Detect fake images used in scams,
            fake profiles, and misinformation.
          </p>
        </div>

      </div>

    </section>

  )

}