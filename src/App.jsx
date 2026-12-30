import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Work from "./components/Work";
import Testimonials from "./components/Testimonials";
import Process from "./components/Process";
import Pricing from "./components/Pricing";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";
import { colors } from "./theme";
import useReveal from "./hooks/useReveal";

const divider = (
  <hr
    style={{
      border: "none",
      borderTop: `1px solid ${colors.border}`,
      maxWidth: "1000px",
      margin: "0 auto",
    }}
  />
);

export default function App() {
  useReveal();

  // Setelah ganti bahasa, kembali ke section yang tadi dibaca (lihat
  // LanguageSwitch). Hash dihapus supaya refresh tidak melompat ke sana lagi.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    const { pathname, search } = window.location;
    window.history.replaceState(null, "", pathname + search);
  }, []);

  return (
    <div style={{ background: colors.bg, minHeight: "100vh" }}>
      <Navbar />
      <main>
        <Hero />
        <About />
        {divider}
        <Services />
        {divider}
        <Work />
        {divider}
        <Testimonials />
        {divider}
        <Process />
        {divider}
        <Pricing />
        {divider}
        <Faq />
        {divider}
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
