import { legacyHtml } from "../lib/legacyHtml.js";

export default function PrivacyPage() {
  return (
    <div
      className="min-h-screen bg-[#f5f7fb] font-sans text-slate-900"
      dangerouslySetInnerHTML={{ __html: legacyHtml.privacy }}
    />
  );
}
