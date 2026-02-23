import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Work", href: "#work" },
    { name: "About", href: "#home" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${scrolled ? "py-3" : "py-6"}`}>
      <div className="max-w-6xl mx-auto px-4">
        <div className={`flex justify-between items-center px-6 py-3 rounded-2xl border transition-all duration-500 ${scrolled ? "bg-slate-900/90 backdrop-blur-xl border-slate-800 shadow-2xl" : "bg-transparent border-transparent"}`}>
          
          <h1 className="text-xl font-black tracking-tighter text-white">
            JS <span className="text-emerald-500">.</span>
          </h1>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-emerald-400 transition-colors">
                {link.name}
              </a>
            ))}
            <a href="#contact" className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase rounded-lg transition-transform active:scale-95">
              Hire Me
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white p-2" onClick={() => setOpen(!open)}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-slate-950/98 z-[-1] flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}>
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setOpen(false)} className="text-3xl font-black text-white hover:text-emerald-500 uppercase tracking-tighter">
              {link.name}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-4 px-8 py-4 bg-emerald-600 text-white font-black uppercase rounded-xl">
            Let's Talk
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;