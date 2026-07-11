import Image from "next/image";
import footerLogo from "@/public/images/Jyqd3kJvvwuIl3dRRCbEZ84o.png";

const columns = [
  {
    title: "Product",
    links: ["What's new", "Integrations", "Pitch for teams", "Pitch Agent", "Pitch decks"],
  },
  {
    title: "Templates",
    links: [
      "Pitch deck",
      "Marketing",
      "Startups",
      "Design",
      "Sales",
      "Business",
      "UX",
      "Proposal",
      "Report",
    ],
  },
  {
    title: "Company",
    links: ["About", "Press Room", "Careers", "Blogs", "Affiliates", "Academy", "Help center", "Status"],
  },
  {
    title: "Legal",
    links: [
      "Terms of Use",
      "Privacy Policy",
      "Legal Notice",
      "DPA",
      "DMCA Policy",
      "ERDF Support",
      "GDPR",
      "Security Policy",
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ultraviolet text-white px-6">
      <div className="max-w-[1402px] mx-auto py-16 flex flex-col gap-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h4 className="font-bold text-sm text-mauve">{col.title}</h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-white/70 hover:text-white text-sm transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-8 border-t border-white/10">
          <div className="flex items-center gap-2 font-bold text-lg">
            <Image
              src={footerLogo}
              alt=""
              width={28}
              height={28}
              className="rounded-md"
            />
            Pitch
          </div>
          <div className="flex items-center gap-4">
            {["X", "LinkedIn", "Instagram", "YouTube", "TikTok"].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs"
              >
                {s[0]}
              </a>
            ))}
          </div>
          <p className="text-white/50 text-sm">
            &copy; 2026 Pitch Software GmbH. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
