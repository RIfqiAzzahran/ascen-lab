import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Product from "./pages/Product";
import { lang } from "./i18n";
import { matchRoute } from "./routes";
import { colors } from "./theme";
import useReveal from "./hooks/useReveal";

const PAGES = {
  home: Home,
  projects: Projects,
  project: ProjectDetail,
  product: Product,
};

// Pindah halaman selalu memuat ulang, jadi cukup dibaca sekali.
const route = matchRoute(lang, window.location.pathname);
const Page = PAGES[route.page];

export default function App() {
  useReveal();

  // Link dari halaman lain atau ganti bahasa membawa section tujuan di hash
  // (lihat Navbar & LanguageSwitch). Hash dihapus supaya refresh tidak
  // melompat ke sana lagi.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    const { pathname, search } = window.location;
    window.history.replaceState(null, "", pathname + search);
  }, []);

  return (
    <div style={{ background: colors.bg, minHeight: "100vh" }}>
      <Navbar route={route} />
      <main>
        <Page slug={route.slug} />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
