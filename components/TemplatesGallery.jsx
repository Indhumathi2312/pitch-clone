import Image from "next/image";
import templateOne from "@/public/images/7YVCxRFT4SqlFMDAlEz0lAOEN0.png";
import templateTwo from "@/public/images/VjWZWVor7vTsfrVByyMiObzMXc.png";
import templateThree from "@/public/images/OYX0NnaQiruZ2ZxFyVI9wao1X78.png";
import templateFour from "@/public/images/ZzNGIHM8NCU3aUr5ZFlsRiFEk8.png";

const templates = [
  { title: "Creative Brief", image: templateOne },
  { title: "Pitch Deck", image: templateTwo },
  { title: "Team Update", image: templateThree },
  { title: "Brand Kit", image: templateFour },
];

export default function TemplatesGallery() {
  return (
    <section className="overflow-hidden bg-ultraviolet px-4 py-32 sm:px-6">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center text-center">
        <p className="eyebrow !text-mauve mb-5">TEMPLATES</p>
        <h2 className="mb-16 max-w-4xl text-5xl font-extrabold tracking-[-0.04em] text-white md:text-7xl">
          Templates to get you started.
        </h2>

        <div className="hide-scrollbar flex w-full snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-8 md:px-10">
          {templates.map((template) => (
            <article
              key={template.title}
              className="flex h-[390px] min-w-[300px] shrink-0 snap-center flex-col justify-between rounded-[32px] bg-lavender p-4 text-left transition-transform hover:scale-[1.02] md:h-[520px] md:min-w-[430px]"
            >
              <div className="relative aspect-[2/1] overflow-hidden rounded-2xl bg-white">
                <Image
                  src={template.image}
                  alt=""
                  fill
                  sizes="430px"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="mb-2 text-2xl font-bold tracking-tight text-ink md:text-4xl">
                  {template.title}
                </h3>
                <p className="text-lg font-medium text-ink/70">Use this template -&gt;</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
