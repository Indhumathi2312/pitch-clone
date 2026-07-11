import Image from "next/image";
import whyPitchOne from "@/public/images/HbUmNNo0HrMxnA0jW6213QxU7Q.png";
import whyPitchTwo from "@/public/images/j5rAAsnVfx9oi9sXo5BJcBGCuGQ.png";
import whyPitchThree from "@/public/images/aTlTnXxHZYt2SLJDh0oXrcQyA3Q.png";
import whyPitchFour from "@/public/images/xdJDwJnKfVw9EH3WqYrcnZ8ndhU.png";

const items = [
  {
    title: "Make stunning slides",
    body: "Your audience sees hundreds of presentations. Use Pitch's powerful editor to stand out with sleek slides enhanced by high-res video, animations, and custom fonts.",
    active: true,
  },
  {
    title: "Pitch like a pro",
    body: "Import customer data, generate personalized decks in bulk, share content in custom deal rooms, and track visitor engagement so you know when to follow up.",
  },
  {
    title: "Showcase your brand",
    body: "When your team is pitching at scale, consistency can fall apart fast. Pitch keeps everyone aligned with shared templates, a brand library, and AI that adapts to your workflow.",
  },
  {
    title: "Stay in control",
    body: "With every team presentation in a single cloud-based workspace, you can easily organize workflows and stay on top of your shared content and collateral.",
  },
];

const images = [
  whyPitchOne,
  whyPitchTwo,
  whyPitchThree,
  whyPitchFour,
];

export default function WhyPitch() {
  return (
    <section className="px-6 pt-20">
      <div className="max-w-container mx-auto pb-24">
        <div className="flex flex-col items-start gap-5 pt-6">
          <p className="eyebrow">WHY PITCH</p>
          <div className="flex flex-col gap-6">
            <h2 className="font-extrabold tracking-tight text-4xl md:text-5xl lg:text-6xl leading-[0.9] max-w-2xl">
              Pitch is your presentation workspace
            </h2>
            <p className="text-muted text-lg max-w-md">
              From first slide to final delivery, Pitch is where teams create
              presentations that actually land.
            </p>
          </div>
        </div>

        <div className="mt-16 grid md:grid-cols-2 gap-10 items-start">
          <div className="flex flex-col gap-16">
            {items.map((item) => (
              <div key={item.title} className="flex flex-col gap-5">
                <div className="flex items-center gap-4">
                  <span
                    className={`w-8 h-8 rounded-full ${
                      item.active ? "bg-majorelle" : "bg-majorelle/10"
                    }`}
                  />
                  <h3 className="font-bold text-2xl">{item.title}</h3>
                </div>
                <p className="text-muted max-w-md">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="relative aspect-[1200/1262] rounded-xl2 overflow-hidden sticky top-32 hidden md:block">
            <Image
              src={images[0]}
              alt="Pitch product screenshot"
              fill
              sizes="600px"
              className="object-cover"
            />
          </div>

          {/* mobile stacked images */}
          <div className="md:hidden flex flex-col gap-6">
            {images.map((src) => (
              <div key={src} className="relative aspect-[1200/1262] rounded-xl2 overflow-hidden">
                <Image src={src} alt="Pitch product screenshot" fill sizes="100vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
