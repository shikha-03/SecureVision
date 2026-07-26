import { Link } from "../lib/router.jsx";

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant/30 bg-white py-12">
      <div className="mx-auto grid max-w-container-max gap-8 px-4 md:grid-cols-[1.6fr_1fr_1fr] md:px-10">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-lg font-bold text-white">S</span>
            <span className="font-display text-xl font-extrabold">SECUREVISION</span>
          </div>
          <p className="max-w-xl text-on-surface-variant">
            Advancing digital integrity with AI-powered image and video verification.
          </p>
        </div>
        <div>
          <h3 className="mb-3 font-display text-lg font-bold">AI Detection</h3>
          <p className="text-on-surface-variant">Media verification</p>
          <p className="text-on-surface-variant">Forensic reports</p>
          <p className="text-on-surface-variant">Detection API</p>
        </div>
        <div>
          <h3 className="mb-3 font-display text-lg font-bold">About</h3>
          <div className="flex flex-col gap-2 text-on-surface-variant">
            <Link to="/about" className="hover:text-primary">About Us</Link>
            <Link to="/ethics" className="hover:text-primary">Ethics Board</Link>
            <Link to="/privacy" className="hover:text-primary">Privacy Policy</Link>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-container-max border-t border-outline-variant/30 px-4 pt-6 text-center text-on-surface-variant md:px-10">
        © 2026 SecureVision. All rights reserved.
      </p>
    </footer>
  );
}
