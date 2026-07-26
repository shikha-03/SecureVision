import { createContext, useContext, useEffect, useMemo, useState } from "react";

const RouterContext = createContext({
  pathname: window.location.pathname,
  navigate: () => {},
});

function normalizePath(path) {
  if (!path) return "/";
  try {
    return new URL(path, window.location.origin).pathname || "/";
  } catch {
    return path.startsWith("/") ? path : `/${path}`;
  }
}

export function RouterProvider({ children }) {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const value = useMemo(() => ({
    pathname,
    navigate(to) {
      const nextPath = normalizePath(to);
      if (nextPath === window.location.pathname) return;
      window.history.pushState({}, "", nextPath);
      setPathname(nextPath);
      window.scrollTo({ top: 0, behavior: "auto" });
    },
  }), [pathname]);

  return (
    <RouterContext.Provider value={value}>
      {children}
    </RouterContext.Provider>
  );
}

export function useNavigate() {
  return useContext(RouterContext).navigate;
}

export function usePathname() {
  return useContext(RouterContext).pathname;
}

export function Link({ to, children, onClick, ...props }) {
  const navigate = useNavigate();

  function handleClick(event) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.altKey ||
      event.ctrlKey ||
      event.shiftKey
    ) {
      return;
    }

    event.preventDefault();
    navigate(to);
  }

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

export function NavLink({ to, className, children, ...props }) {
  const pathname = usePathname();
  const isActive = pathname === normalizePath(to);
  const resolvedClassName = typeof className === "function"
    ? className({ isActive })
    : className;

  return (
    <Link to={to} className={resolvedClassName} {...props}>
      {children}
    </Link>
  );
}
