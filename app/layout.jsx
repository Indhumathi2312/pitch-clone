import "./globals.css";

export const metadata = {
  title: "Pitch - The AI presentation workspace",
  description:
    "Pitch is the AI presentation workspace where professionals collaborate on, create, and deliver winning slide decks while staying on brand.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
