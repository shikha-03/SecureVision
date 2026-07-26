import { useState } from "react";
import { Link, useNavigate } from "../lib/router.jsx";
import { loginUser } from "../lib/api.js";
import { storeUser } from "../lib/auth.js";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser(form);
      if (!data.token) throw new Error(data.message || "Login failed");
      storeUser({ token: data.token, name: data.name, email: data.email });
      navigate("/");
    } catch (err) {
      setError(err.message || "Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout mode="login">
      <form onSubmit={submit} className="w-full max-w-sm">
        <h1 className="mb-2 text-center font-display text-3xl font-extrabold text-slate-900">
          Login
        </h1>
        <p className="mb-8 text-center text-sm text-slate-500">
          Continue your SecureVision analysis workspace.
        </p>

        <Field
          label="Email"
          type="email"
          value={form.email}
          onChange={(email) => setForm({ ...form, email })}
        />
        <Field
          label="Password"
          type="password"
          value={form.password}
          onChange={(password) => setForm({ ...form, password })}
        />

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full rounded-md bg-emerald-600 py-3 text-sm font-extrabold uppercase tracking-wide text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="mt-7 text-center text-sm text-slate-500">
          New here?{" "}
          <Link to="/signup" className="font-bold text-emerald-700 hover:text-emerald-800">
            Create account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export function AuthLayout({ mode, children }) {
  const isLogin = mode === "login";

  return (
    <main className="min-h-screen bg-[#eef4fb] px-4 py-8">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:text-emerald-700"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-600 text-white">
          S
        </span>
        SecureVision
      </Link>

      <section className="mx-auto grid min-h-[620px] max-w-5xl overflow-hidden rounded-[28px] bg-white shadow-2xl shadow-slate-300/60 md:grid-cols-2">
        <div className="relative hidden overflow-hidden bg-[#dfeaf6] p-10 md:flex md:flex-col md:justify-center">
          <div className="absolute -left-16 -top-16 h-44 w-44 rounded-full bg-white/50" />
          <div className="absolute -bottom-20 right-8 h-56 w-56 rounded-full bg-emerald-200/50" />
          <div className="relative z-10">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.24em] text-emerald-700">
              {isLogin ? "Welcome Back" : "Join SecureVision"}
            </p>
            <h2 className="font-display text-3xl font-extrabold leading-tight text-slate-900">
              {isLogin ? "Verify digital media with confidence." : "Start detecting manipulated media today."}
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-600">
              Upload images and videos, review AI confidence scores, and generate clear forensic reports from one clean dashboard.
            </p>
          </div>

          <div className="relative z-10 mt-12 rounded-[24px] bg-white/70 p-6 shadow-xl backdrop-blur">
            <img
              src="/log.jpeg"
              alt="Deepfake verification visual"
              className="h-56 w-full rounded-2xl object-cover"
            />
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-white px-4 py-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  AI Status
                </p>
                <p className="font-bold text-slate-900">Forensic engine ready</p>
              </div>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-700">
                LIVE
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center px-6 py-12 md:px-12">
          {children}
        </div>
      </section>
    </main>
  );
}

function Field({ label, type, value, onChange }) {
  return (
    <label className="mb-4 block">
      <span className="mb-2 block text-sm font-bold text-slate-600">{label}</span>
      <input
        required
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-md border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
      />
    </label>
  );
}

export { Field };
