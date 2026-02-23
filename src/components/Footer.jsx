import React from "react";

const Footer = () => {
  return (
    <footer className="py-12 border-t border-slate-900 bg-slate-950">
      <div className="max-w-6xl mx-auto px-6 text-center md:text-left">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="text-xl font-black text-white">JAINAM SATHWARA</h2>
            <p className="text-slate-500 text-xs mt-2 uppercase tracking-widest font-bold">© {new Date().getFullYear()} All Rights Reserved</p>
          </div>

          <div className="flex gap-6 md:gap-10">
            {["GitHub", "LinkedIn", "Mail"].map((social) => (
              <a key={social} href="#" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hover:text-emerald-500 transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;