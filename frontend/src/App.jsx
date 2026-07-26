import HomePage from "./pages/HomePage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import EthicsPage from "./pages/EthicsPage.jsx";
import PrivacyPage from "./pages/PrivacyPage.jsx";
import { usePathname } from "./lib/router.jsx";

export default function App() {
  const pathname = usePathname();
  const pages = {
    "/": <HomePage />,
    "/login": <LoginPage />,
    "/signup": <SignupPage />,
    "/about": <AboutPage />,
    "/ethics": <EthicsPage />,
    "/privacy": <PrivacyPage />,
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {pages[pathname] || <HomePage />}
    </div>
  );
}
