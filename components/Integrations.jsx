import Image from "next/image";
import integrationOne from "@/public/images/nRfqYD29AFNmd55c1jM7dpEdZiY.png";
import integrationTwo from "@/public/images/FHIwZdjOuLiVhVl3SZ0uSCAnLf4.png";
import integrationThree from "@/public/images/ZzNGIHM8NCU3aUr5ZFlsRiFEk8.png";

const useCases = [
  {
    title: "Sales",
    body: "Create branded slides from an import, share custom sales rooms, and track engagement from every buyer.",
    image: integrationOne,
  },
  {
    title: "Marketing",
    body: "Launch campaigns, protect your brand, and build reusable decks your whole company can trust.",
    image: integrationTwo,
  },
  {
    title: "Leadership",
    body: "Turn strategy, performance updates, and board communication into crisp narratives that move decisions forward.",
    image: integrationThree,
  },
];

export default function Integrations() {
  return (
    <section className="relative z-20 overflow-hidden bg-white px-4 py-24 sm:px-6">
      <div className="mx-auto flex max-w-container flex-col items-center text-center">
        <p className="eyebrow mb-5">WORKFLOWS</p>
        <h2 className="mb-6 max-w-3xl text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] text-ink md:text-6xl">
          Pitch is for people who mean business
        </h2>
        <p className="mb-14 max-w-2xl text-lg text-ink/70 md:text-xl">
          Keep every high-stakes presentation on brand, from sales rooms and
          investor updates to campaign plans and company meetings.
        </p>

        <div className="grid grid-cols-2 items-center justify-center gap-8 opacity-70 md:grid-cols-4 md:gap-12">
          {["Notion", "Slack", "Figma", "Airtable"].map((name) => (
            <div key={name} className="text-2xl font-bold text-ink">
              {name}
            </div>
          ))}
        </div>

        <div className="mt-24 grid w-full gap-6 text-left md:grid-cols-3">
          {useCases.map((item) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-xl2 bg-lavender/50 p-4 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[2/1] overflow-hidden rounded-2xl bg-white">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <h3 className="text-2xl font-extrabold tracking-tight">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/65">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
