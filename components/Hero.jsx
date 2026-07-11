import Image from "next/image";
import heroBgOne from "@/public/images/88V6MPXGJUKnAR6djU65NCJMU8.svg";
import heroAvatar1 from "@/public/images/kvNF1wOwaUfesLU3sLJuiQTHFvw.png";
import heroAvatar2 from "@/public/images/YeEONZ55TsZQA1AE5inS1IYY99A.jpg";
import heroAvatar3 from "@/public/images/JVZqMwsIVKYV4vmub7hhVZhs.png";
import heroAvatar4 from "@/public/images/OjaRHcrA9lEHtXEC1Na1Jdyvbc.png";
import heroAvatar5 from "@/public/images/LP3iTJkH2ZHcJT3ZaBplwgmhxQ.jpg";
import heroAvatar6 from "@/public/images/kzFkl6OHMR6VWnE2x7qsxxanSo.jpg";
import heroAvatar7 from "@/public/images/A8eRuGr1vXQq8ZV9Xbsr5eMAWA.png";
import heroAvatar8 from "@/public/images/kU9iv6ACzxRytWN2FllyMCzTnY.png";
import heroAvatar9 from "@/public/images/Lb65IOhleSK1Dlq7d5lZlSnrHI.jpg";
import heroAvatar10 from "@/public/images/xnAI4HUI7aEUDaqqbwBNsmRbDPc.jpg";
import heroAvatar11 from "@/public/images/DoY2PSJpDoyALYqwKOmYOU7IJLY.png";
import heroAvatar12 from "@/public/images/MBxOb8lXbaM1GfyHaoutR8JES7A.jpg";
import heroAvatar13 from "@/public/images/IPDQ3xdqHOVclaG6ulSiXjKJJU.jpg";
import heroAvatar14 from "@/public/images/oDyroPS0MQFTqSEzD7UIbLnKIVo.jpg";
import heroAvatar15 from "@/public/images/MlxCYS5uRB23HSFbg9tF5gNJgg.jpg";
import heroAvatar16 from "@/public/images/2nYLhtGc78TQ9aJOZenTOut74y0.png";
import heroAvatar17 from "@/public/images/G4jheuiyWWNbaPBK9fDnJ91TeE.jpg";
import heroAvatar18 from "@/public/images/GQV59IWyGRHwXtH7nTTtaIWuU.jpg";
import heroAvatar19 from "@/public/images/XAL4Wa3PvuMwDhBGELxHF5OCPQ.jpg";

const FLOATING_AVATARS = [
  { src: heroAvatar1, width: 292, height: 157, left: "50%", top: "8.7%", blur: 0 },
  { src: heroAvatar2, width: 292, height: 157, left: "19.4%", top: "27%", blur: 0 },
  { src: heroAvatar3, width: 292, height: 157, left: "84.6%", top: "60%", blur: 0 },
  { src: heroAvatar4, width: 292, height: 157, left: "11.5%", top: "65%", blur: 0 },
  { src: heroAvatar5, width: 292, height: 157, left: "94%", top: "-3.4%", blur: 0 },
  { src: heroAvatar6, width: 192, height: 104, left: "3.8%", top: "14.2%", blur: 2 },
  { src: heroAvatar7, width: 192, height: 104, left: "70.3%", top: "54.5%", blur: 2 },
  { src: heroAvatar8, width: 192, height: 104, left: "86.8%", top: "27%", blur: 2 },
  { src: heroAvatar9, width: 192, height: 104, left: "-3.9%", top: "-3.4%", blur: 2 },
  { src: heroAvatar10, width: 192, height: 104, left: "-0.6%", top: "76%", blur: 2 },
  { src: heroAvatar11, width: 192, height: 104, left: "97.3%", top: "79.3%", blur: 2 },
  { src: heroAvatar12, width: 140, height: 76, left: "21.4%", top: "1%", blur: 1.5 },
  { src: heroAvatar13, width: 140, height: 76, left: "67.6%", top: "-0.1%", blur: 1.5 },
  { src: heroAvatar14, width: 140, height: 76, left: "8.4%", top: "44.6%", blur: 1.5 },
  { src: heroAvatar15, width: 140, height: 76, left: "22.5%", top: "79.3%", blur: 1.5 },
  { src: heroAvatar16, width: 140, height: 76, left: "74.2%", top: "84.8%", blur: 1.5 },
  { src: heroAvatar17, width: 140, height: 76, left: "-7%", top: "38%", blur: 1.5 },
  { src: heroAvatar18, width: 140, height: 76, left: "104.4%", top: "44.6%", blur: 1.5 },
  { src: heroAvatar19, width: 140, height: 76, left: "30.4%", top: "51.2%", blur: 1.5 },
];

export default function Hero() {
  return (
    <section className="relative bg-[#6432f9] overflow-hidden pt-[180px] pb-32 px-4 sm:px-6 flex flex-col items-center min-h-screen">
      {/* Background glow & blur */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src={heroBgOne}
          alt=""
          fill
          priority
          className="object-cover object-center opacity-80 blur-md scale-105"
        />
      </div>

      {/* Floating slide thumbnails */}
      <div className="absolute inset-0 z-0 pointer-events-none hidden lg:block overflow-visible">
        <div className="relative w-full max-w-7xl mx-auto h-[800px] mt-10">
          {FLOATING_AVATARS.map((avatar, i) => (
            <div
              key={i}
              className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-105 duration-300 pointer-events-auto cursor-default"
              style={{
                left: avatar.left,
                top: avatar.top,
                width: avatar.width * 0.85,
                height: avatar.height * 0.85,
                zIndex: avatar.width > 200 ? 3 : avatar.width > 150 ? 2 : 1,
              }}
            >
              <Image
                src={avatar.src}
                alt=""
                fill
                sizes={`${avatar.width}px`}
                className="object-cover rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
                style={{ filter: avatar.blur ? `blur(${avatar.blur}px)` : "none" }}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col items-center text-center px-4 mt-10">
        <h1 className="fade-up text-white font-extrabold tracking-[-0.04em] leading-[0.9] text-[70px] sm:text-[90px] md:text-[120px] lg:text-[160px] xl:text-[200px] mb-12">
          Create slides<br className="hidden md:block" /> that win.
        </h1>

        {/* AI prompt box standalone overlay */}
        <div className="relative w-full max-w-[740px] px-4 md:px-0 mt-4">
          <div
            className="absolute -inset-10 rounded-[60px] blur-[30px] pointer-events-none z-0 opacity-60"
            style={{
              background: "radial-gradient(ellipse at center, rgba(198,165,255,0.4) 0%, transparent 70%)",
            }}
          />
          
          <div className="relative z-10 bg-white rounded-[24px] p-4 flex flex-col gap-4 shadow-2xl border border-white/50">
            <textarea
              placeholder="Generate a sales presentation for a digital marketplace"
              rows={1}
              className="w-full resize-none border-none outline-none bg-transparent text-gray-800 text-base md:text-lg leading-relaxed placeholder:text-gray-400 min-h-[60px] p-2"
            />
            <div className="w-full flex justify-between items-center px-2 pb-1">
              <button className="flex items-center gap-2 text-sm md:text-base font-semibold text-gray-700 hover:text-gray-900 transition-colors">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M12 5V19M5 12H19" />
                  </svg>
                </div>
                Prompts
              </button>
              
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#cba3ff] text-white text-sm md:text-base font-semibold hover:bg-[#b88cff] transition-colors shadow-sm">
                Generate
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Subtext updated to match video */}
        <p className="fade-up text-white/95 text-lg md:text-[22px] font-medium max-w-[700px] leading-relaxed mt-12 relative z-20">
          From prompt to presentation, 4M+ teams create and deliver winning slides together in Pitch.
        </p>

        {/* Logo ticker updated to match video */}
        <div className="relative mt-24 w-full overflow-hidden max-w-[1200px] mx-auto z-10">
          <div className="ticker-track opacity-90 flex">
            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="flex items-center gap-12 shrink-0 pr-12">
                {["synthesia", "Pentagram", "KOLO", "perplexity", "THRIVE GLOBAL", "CLEVELAND BROWNS", "Linear"].map(
                  (name) => (
                    <span key={name} className="text-white font-bold text-xl md:text-2xl tracking-tight whitespace-nowrap opacity-80 hover:opacity-100 transition-opacity cursor-default">
                      {name}
                    </span>
                  )
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}