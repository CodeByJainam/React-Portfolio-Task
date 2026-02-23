import React from "react";
const projects = [
  {
    id: 1,
    name: "Hydria Mineral Water",
    category: "Static Web Page",
    img: "https://hydria.vercel.app/banners/background1.jpg",
  },
  {
    id: 2,
    name: "Restuarant UI",
    category: "Web Design",
    img: "./public/images/Screenshot 2026-02-23 155155.png",
  },
  {
    id: 3,
    name: "Enclave Minds Website",
    category: "React App",
    img: "./public/images/Screenshot 2026-02-23 155704.png",
  },
];

const Work = () => {
  return (
    <section id="work" className="py-20 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 md:mb-20 text-center md:text-left">
          <span className="text-emerald-500 font-black uppercase tracking-widest text-[10px]">
            Recent Works
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-white mt-4 tracking-tighter">
            DIGITAL CRAFT<span className="text-emerald-500">.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {projects.map((p) => (
            <div key={p.id} className="group cursor-pointer">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-900 border border-slate-800">
                <img
                  src={p.img}
                  alt={p.name}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">
                    {p.category}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-white mt-1">
                    {p.name}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
