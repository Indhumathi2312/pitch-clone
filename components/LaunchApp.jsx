export default function LaunchApp() {
  return (
    <section className="bg-white px-6">
      <div className="max-w-container mx-auto py-24 flex flex-col items-center gap-8 text-center">
        <div className="inline-flex items-center gap-3 border border-mauve/40 rounded-full px-6 py-3 bg-lavender/40">
          <span className="w-2 h-2 rounded-full bg-lime" />
          <span className="font-bold text-sm">Start creating</span>
        </div>
        <h2 className="font-extrabold text-5xl md:text-7xl max-w-4xl leading-[0.95] tracking-[-0.04em]">
          Ready to create slides that win?
        </h2>
        <p className="max-w-xl text-lg text-ink/65">
          Join millions of teams building sharper presentations, faster feedback
          loops, and more memorable client experiences in Pitch.
        </p>
        <div className="flex items-center gap-5">
          <a href="https://app.pitch.com/?signup" className="btn-secondary">
            Sign up for free
          </a>
          <a href="https://pitch.com/demo" className="btn-primary border border-ink/10">
            Get a demo
          </a>
        </div>
      </div>
    </section>
  );
}
