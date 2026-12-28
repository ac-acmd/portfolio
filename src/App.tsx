import { Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Nav from "@/src/components/Nav";
import Footer from "@/src/components/Footer";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import CaseStudyDetail from "./pages/CaseStudyDetail";
import SpectrumASelfReflectionToolPrivacyPolicy from "./pages/SpectrumASelfReflectionToolPrivacyPolicy";
import AiFactory from "./pages/AiFactory";

export default function App() {
  return (
    <div className="min-h-full flex flex-col bg-white text-foreground">
      <Nav />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
          <Route path="/spectrum-a-self-reflection-tool-privacy-policy" element={<SpectrumASelfReflectionToolPrivacyPolicy />} />
          <Route path="/ai-factory" element={<AiFactory />} />
        </Routes>
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
