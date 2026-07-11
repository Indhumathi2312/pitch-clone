import Image from "next/image";
import toolkitOne from "@/public/images/7YVCxRFT4SqlFMDAlEz0lAOEN0.png";
import toolkitTwo from "@/public/images/nRfqYD29AFNmd55c1jM7dpEdZiY.png";
import toolkitThree from "@/public/images/VjWZWVor7vTsfrVByyMiObzMXc.png";
import toolkitFour from "@/public/images/OYX0NnaQiruZ2ZxFyVI9wao1X78.png";

const bento = [
  {
    title: "AI Agent",
    body: "Generate on-brand slides, personalize messaging, enhance visuals, and turn prompts into a polished first draft.",
    bg: "bg-white",
    span: "md:flex-[1.5]",
    image: toolkitOne,
  },
  {
    title: "Slide editor",
    body: "Unlock a powerful yet intuitive editor where every layout, type style, and visual detail stays under your control.",
    bg: "bg-lavender",
    span: "md:flex-1",
    image: toolkitTwo,
  },
  {
    title: "Viewer analytics",
    body: "Know when to follow up with visitor data on everyone who opens and interacts with your decks and pitch rooms.",
    bg: "bg-ultraviolet",
    text: "text-white",
    span: "md:flex-1",
    image: toolkitThree,
  },
  {
    title: "Pitch rooms",
    body: "Share presentations and resources in custom deal rooms to deliver a truly personalized client experience.",
    bg: "bg-white",
    span: "md:flex-[1.5]",
    image: toolkitFour,
  },
  {
    title: "Brand library",
    body: "Keep everything consistent with custom fonts, templates, and your approved brand media in a shared team library.",
    bg: "bg-lavender",
    span: "md:flex-1",
  },
  {
    title: "Team organization",
    body: "Collaborate in the cloud. Organize your work and stay on top of everything your team has created or shared.",
    bg: "bg-ultraviolet",
    text: "text-white",
    span: "md:flex-1",
  },
  {
    title: "Unrivaled visuals",
    body: "Showcase high-res media, create animations, embed interactive content, or generate visuals with AI.",
    bg: "bg-majorelle",
    text: "text-white",
    span: "md:flex-1",
  },
];

export default function Toolkit() {
  return (
    <section className="relative overflow-hidden px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-lavender/40 via-white to-white pointer-events-none" />
      <div className="relative mx-auto flex max-w-container flex-col gap-16 py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <p className="eyebrow">TOOLKIT</p>
          <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
            A complete presentation toolkit
          </h2>
          <p className="text-lg text-muted">
            Everything fast-moving teams need to create, collaborate, deliver,
            and learn from consistently beautiful presentations.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-6 md:flex-row">
            {bento.slice(0, 2).map((item) => (
              <BentoCard key={item.title} item={item} />
            ))}
          </div>
          <div className="flex flex-col gap-6 md:flex-row">
            {bento.slice(2, 4).map((item) => (
              <BentoCard key={item.title} item={item} />
            ))}
          </div>
          <div className="flex flex-col gap-6 md:flex-row">
            {bento.slice(4, 7).map((item) => (
              <BentoCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BentoCard({ item }) {
  return (
    <article
      className={`${item.span} ${item.bg} ${item.text ?? "text-ink"} flex min-h-[300px] flex-col justify-between gap-6 overflow-hidden rounded-xl2 p-6 md:p-8`}
    >
      <div className="flex flex-col gap-3">
        <h3 className="text-2xl font-bold">{item.title}</h3>
        <p className={item.text ? "text-white/80" : "text-muted"}>{item.body}</p>
      </div>
      {item.image ? (
        <div className="relative -mx-2 mt-2 aspect-[2/1] overflow-hidden rounded-2xl bg-white/60">
          <Image src={item.image} alt="" fill sizes="600px" className="object-cover" />
        </div>
      ) : null}
    </article>
  );
}
