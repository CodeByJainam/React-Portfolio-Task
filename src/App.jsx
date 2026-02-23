import React from "react";
import Header from "./components/Header";
import Slider from "./components/Slider";
import Work from "./components/Work";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-emerald-500/30 selection:text-emerald-400">
      {/* Dynamic Background Noise/Glow */}
      <div className="fixed inset-0 z-0 opacity-30 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10">
        <Header />
        <main>
          <Slider />
          <Work />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;