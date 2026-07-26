import { useState } from "react";
import { Link, useNavigate } from "../lib/router.jsx";
import { signupUser } from "../lib/api.js";
import { AuthLayout, Field } from "./LoginPage.jsx";

export default function SignupPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function submit(event) {
    event.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const data = await signupUser({
        name: form.name,
        email: form.email,
        password: form.password,
      });
      if (data.message === "Email already exists") throw new Error(data.message);
      alert("Account created successfully!");
      navigate("/login");
    } catch (err) {
      setError(err.message || "Unable to create account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout mode="signup">
      <form onSubmit={submit} className="w-full max-w-sm">
        <h1 className="mb-2 text-center font-display text-3xl font-extrabold text-slate-900">
          Register
        </h1>
        <p className="mb-8 text-center text-sm text-slate-500">
          Unlock AI media verification by signing up below.
        </p>

        <Field
          label="Full Name"
          type="text"
          value={form.name}
          onChange={(name) => setForm({ ...form, name })}
        />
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
        <Field
          label="Confirm Password"
          type="password"
          value={form.confirmPassword}
          onChange={(confirmPassword) => setForm({ ...form, confirmPassword })}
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
          {loading ? "Creating account..." : "Sign Up"}
        </button>

        <p className="mt-7 text-center text-sm text-slate-500">
          Already registered?{" "}
          <Link to="/login" className="font-bold text-emerald-700 hover:text-emerald-800">
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
