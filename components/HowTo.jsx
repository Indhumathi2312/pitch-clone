import Image from "next/image";
import howToOne from "@/public/images/7YVCxRFT4SqlFMDAlEz0lAOEN0.png";
import howToTwo from "@/public/images/OYX0NnaQiruZ2ZxFyVI9wao1X78.png";
import howToThree from "@/public/images/VjWZWVor7vTsfrVByyMiObzMXc.png";

const steps = [
  {
    n: "(01)",
    title: "Create",
    heading: "Intuitive slide creation",
    body: "Start from a blank canvas or template, or use AI to generate on-brand slides in seconds. Keep full design control over every detail, so your slides always stand out.",
    bg: "bg-white",
    text: "text-ink",
    accent: "text-majorelle",
    image: howToOne,
  },
  {
    n: "(02)",
    title: "Collaborate",
    heading: "Remove team bottlenecks",
    body: "The best presentations are made together, but they do not have to take weeks. Live co-editing, slide assignments, and comments mean your team moves faster and smarter.",
    bg: "bg-ultraviolet",
    text: "text-white",
    accent: "text-mauve",
    image: howToTwo,
  },
  {
    n: "(03)",
    title: "Deliver",
    heading: "Present unforgettable slides",
    body: "Grab attention with interactive embeds and animations, share presentations through live links and custom deal rooms, then track engagement so you know when to follow up.",
    bg: "bg-majorelle",
    text: "text-white",
    accent: "text-white",
    image: howToThree,
  },
];

export default function HowTo() {
  return (
    <section className="px-6">
      <div className="mx-auto max-w-container py-24">
        <div className="mb-16 flex max-w-2xl flex-col gap-5">
          <p className="eyebrow">HOW TO</p>
          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
            From first draft to closed deal, and beyond
          </h2>
          <p className="max-w-xl text-lg text-muted">
            The best presentations are not made by just one person. In Pitch,
            your whole team works together to create sleek, effective slides.
          </p>
        </div>

        <div className="scrollbar-hide flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
          {steps.map((step) => (
            <article
              key={step.title}
              className={`flex w-[85%] shrink-0 snap-start flex-col gap-8 rounded-xl2 p-8 md:w-[520px] ${step.bg} ${step.text}`}
            >
              <div className="flex flex-col gap-2">
                <span className={`text-lg font-bold ${step.accent}`}>{step.n}</span>
                <h3 className={`text-4xl font-bold ${step.accent}`}>{step.title}</h3>
              </div>
              <div className="relative aspect-[2310/1062] overflow-hidden rounded-2xl">
                <Image
                  src={step.image}
                  alt=""
                  fill
                  sizes="520px"
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className={`mb-2 text-xl font-bold ${step.accent}`}>{step.heading}</h4>
                <p className={step.bg === "bg-white" ? "text-muted" : "text-white/80"}>
                  {step.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
