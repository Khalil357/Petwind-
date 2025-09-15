import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Schedule from "./pages/Schedule";
import Speakers from "./pages/Speakers";
import Sponsors from "./pages/Sponsors";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-black text-white">
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="flex-grow w-full pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/speakers" element={<Speakers />} />
          <Route path="/sponsors" element={<Sponsors />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
