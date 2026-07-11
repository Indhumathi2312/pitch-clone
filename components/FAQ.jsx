"use client";

import { useState } from "react";

const faqs = [
  {
    q: "Is Pitch free to use?",
    a: "Yes, Pitch's Free plan lets you create unlimited presentations forever. You can learn more about our Plus, Team, and Business plans on our pricing page. Each plan's price depends on the amount of seats you need and is billed on a monthly or annual subscription.",
  },
  {
    q: "Can I hire Pitch to build my presentation for me?",
    a: "We don't offer custom design services, but you're in good hands. Use Pitch Agent to generate a presentation in seconds, or choose from over 150 templates in our gallery for a head start. We can also recommend great creative agencies familiar with Pitch if you'd like further help.",
  },
  {
    q: "Does Pitch offer a free trial?",
    a: "Free trials are available to some customers depending on their needs. Please contact support if you would like more information about this option.",
  },
  {
    q: "Can I import my existing deck, and if so, in what format?",
    a: "Yes! You can upload a PPTX file. If you're coming from Google Slides, Keynote, or another tool, export to PPTX so you can use our importer.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section className="bg-ultraviolet px-6">
      <div className="max-w-container mx-auto py-24 flex flex-col md:flex-row gap-16">
        <div className="flex-1">
          <p className="eyebrow !text-mauve">FAQS</p>
          <h2 className="text-white font-extrabold text-4xl md:text-5xl mt-4 leading-tight">
            Not just another slide tool
          </h2>
        </div>

        <div className="flex-1 flex flex-col divide-y divide-white/10">
          {faqs.map((f, i) => {
            const isOpen = openIdx === i;
            return (
              <div key={f.q} className="py-6">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  className="w-full flex justify-between items-center text-left text-white font-bold text-lg"
                >
                  {f.q}
                  <span className="ml-4 shrink-0">{isOpen ? "\u2212" : "+"}</span>
                </button>
                {isOpen && <p className="text-white/70 mt-4">{f.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
