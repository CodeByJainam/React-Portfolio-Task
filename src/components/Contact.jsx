import React from "react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 md:py-32 px-6 border-t border-slate-900">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter italic">LET'S BUILD IT.</h2>
          <p className="text-slate-500 mt-4 text-sm md:text-base">Have a vision? Send a message and let's bring it to life.</p>
        </div>

        <form className="space-y-4 md:space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <input type="text" placeholder="Full Name" className="w-full bg-slate-900/50 border border-slate-800 p-4 md:p-5 rounded-xl focus:outline-none focus:border-emerald-500 text-white placeholder:text-slate-600" />
            <input type="email" placeholder="Email" className="w-full bg-slate-900/50 border border-slate-800 p-4 md:p-5 rounded-xl focus:outline-none focus:border-emerald-500 text-white placeholder:text-slate-600" />
          </div>
          <textarea rows="5" placeholder="Message" className="w-full bg-slate-900/50 border border-slate-800 p-4 md:p-5 rounded-xl focus:outline-none focus:border-emerald-500 text-white placeholder:text-slate-600 resize-none"></textarea>
          <button className="w-full py-4 md:py-5 bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase tracking-widest rounded-xl transition-all active:scale-[0.98]">
            Send
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;