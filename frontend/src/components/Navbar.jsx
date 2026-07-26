import { Link, NavLink, useNavigate } from "../lib/router.jsx";
import { clearUser, getStoredUser } from "../lib/auth.js";
import { useEffect, useState } from "react";

const navItems = [
  { to: "/", label: "Detect" },
  { to: "/about", label: "About" },
  { to: "/ethics", label: "Ethics" },
  { to: "/privacy", label: "Privacy" },
];

export default function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setUser(getStoredUser());

    const onStorage = () => setUser(getStoredUser());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function logout() {
    clearUser();
    setUser(null);
    navigate("/");
  }

  return (
    <header className="fixed top-0 z-50 w-full border-b border-outline-variant/40 bg-surface/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-container-max items-center justify-between px-4 md:px-10">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-lg font-bold text-white">S</span>
          <span className="font-display text-xl font-extrabold tracking-normal">SECUREVISION</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm font-semibold transition ${isActive ? "text-primary" : "text-on-surface-variant hover:text-primary"}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {user ? (
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-primary text-sm font-bold text-white">
              {user.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <button
              type="button"
              onClick={logout}
              className="rounded-full bg-surface-container px-4 py-2 text-sm font-semibold text-primary transition hover:bg-surface-container-high"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link to="/login" className="rounded-full px-4 py-2 text-sm font-semibold text-primary transition hover:bg-surface-container">
              Login
            </Link>
            <Link to="/signup" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-container">
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
