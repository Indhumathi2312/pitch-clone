const testimonials = [
  {
    quote:
      "Our work is highly visual and motion-driven. We know our presentations will always look polished and play flawlessly.",
    name: "Tara Dabir, Director of New Business Development",
    bg: "bg-ultraviolet",
    text: "text-white",
  },
  {
    quote:
      "I'm a very happy customer and love the fact that Pitch continuously gets better. It's really hard to imagine going back to Keynote or Google Slides!",
    name: "Edwin Khodabakchian, CEO",
    bg: "bg-lime",
    text: "text-ink",
  },
  {
    quote:
      "Everyone kind of realized super quickly how much better everything became once we switched to Pitch.",
    name: "Lucas L\u00f6f, UX Lead",
    bg: "bg-ultraviolet",
    text: "text-white",
  },
  {
    quote:
      "If more than one person on the team is producing decks, the consistency problem just gets worse over time. But that's easily solved with Pitch. So make the switch!",
    name: "Jelle van Schaick, Head of Marketing",
    bg: "bg-majorelle",
    text: "text-white",
  },
  {
    quote: "This is what product delight looks like.",
    name: "Vlad Zely, Head of Product Design",
    bg: "bg-ultraviolet",
    text: "text-white",
  },
  {
    quote:
      "I love Pitch and have used it for Perplexity's fund raises, board meetings, and internal company presentations. If you're still on Google Slides, migrate \u2014 you won't regret it!",
    name: "Aravind Srinivas, CEO",
    bg: "bg-majorelle",
    text: "text-white",
  },
  {
    quote:
      "Pitch makes it very easy to work with others, with collaboration happening inside the platform.",
    name: "Diogo Pereira, Director of Partnership Operations & Strategy",
    bg: "bg-ultraviolet",
    text: "text-white",
  },
  {
    quote:
      "Pitch simplifies the entire presentation process. We can collaborate, assign slides, discuss updates, and sign off all in one place.",
    name: "Zoe Wellner, Chief of Staff",
    bg: "bg-ultraviolet",
    text: "text-white",
  },
  {
    quote:
      "Other tools were too bulky and slow, with limited video capabilities. We wanted a high-performing tool that let us share decks via URLs to create a seamless experience for our clients. Pitch has been a godsend.",
    name: "Mees Rutten, Founder",
    bg: "bg-mauve",
    text: "text-ink",
  },
  {
    quote: "It's game-changing. Pitch is more powerful, easier to use, and more collaborative.",
    name: "Ravi Mehta, Product Advisor",
    bg: "bg-ultraviolet",
    text: "text-white",
  },
];

function Card({ t }) {
  return (
    <div
      className={`shrink-0 w-[280px] h-[340px] md:w-[312px] md:h-[410px] rounded-[24px] p-6 flex flex-col justify-end gap-4 ${t.bg} ${t.text}`}
    >
      <p className="font-bold text-lg md:text-xl leading-tight">&ldquo;{t.quote}&rdquo;</p>
      <p className="text-sm opacity-80">{t.name}</p>
    </div>
  );
}

export default function Testimonials() {
  const row1 = testimonials.slice(0, 5);
  const row2 = testimonials.slice(5, 10);

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-container mx-auto flex flex-col items-center gap-12">
        <div className="w-full flex flex-col gap-6">
          <div className="ticker-track pr-[24px]">
            {[...row1, ...row1].map((t, i) => (
              <Card key={i} t={t} />
            ))}
          </div>
          <div
            className="ticker-track pr-[24px]"
            style={{ animationDirection: "reverse", animationDuration: "45s" }}
          >
            {[...row2, ...row2].map((t, i) => (
              <Card key={i} t={t} />
            ))}
          </div>
        </div>

        <a
          href="https://pitch.com/blog/customer-stories"
          className="btn-primary bg-transparent border border-ink/20 !text-ink mt-8 px-6"
        >
          See customer stories
        </a>
      </div>
    </section>
  );
}
