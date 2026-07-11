const stats = [
  { value: "4M+", label: "Professional teams choose Pitch to build, deliver, and win." },
  { value: "150+", label: "Templates designed by experts to get you started." },
  { value: "5H+", label: "On average, users save over 5 hours every week." },
];

export default function Payoff() {
  return (
    <section className="px-6">
      <div className="max-w-container mx-auto flex flex-col md:flex-row gap-10 py-24 md:py-32">
        <p className="eyebrow flex-1">THE PAYOFF</p>

        <div className="flex-[2.5] flex flex-col items-center gap-16">
          <h2 className="font-extrabold text-majorelle text-4xl md:text-6xl lg:text-[72px] leading-[1.05] tracking-[-0.03em] text-left md:text-left max-w-5xl">
            Presentations are more than an asset. With Pitch, they&rsquo;re your new
            competitive advantage. Build trust, get buy-in, and win more deals.
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 lg:gap-16 w-full max-w-5xl">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-3">
                <span className="font-extrabold text-majorelle text-6xl md:text-[80px] leading-none tracking-tight">
                  {s.value}
                </span>
                <p className="text-ink/60 font-medium text-lg leading-relaxed">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
