import Link from "next/link";
import {
  Mouse, Keyboard, Headphones, Gamepad2, Armchair, RectangleHorizontal,
  Check, ArrowRight,
} from "lucide-react";

export const metadata = {
  title: "Product Collections | GameRoom",
  description: "Browse GameRoom collections: gaming mice, keyboards, headsets, controllers, mouse pads and chairs.",
};

// "from" price Pricing page ke sabse sasta product se match hona chahiye (USD)
const collections = [
  {
    title: "Gaming Mice",
    text: "Precise sensors and comfortable shapes for fast, accurate aim.",
    from: "39.99",
    points: ["Wired and wireless models", "High-DPI sensors", "Programmable buttons"],
    Icon: Mouse,
  },
  {
    title: "Keyboards",
    text: "Responsive keyboards built for gaming and everyday typing.",
    from: "69.99",
    points: ["Mechanical switches", "RGB backlighting", "Durable frames"],
    Icon: Keyboard,
  },
  {
    title: "Headsets",
    text: "Clear sound and a clear mic for games and voice chat.",
    from: "54.99",
    points: ["Surround sound", "Detachable microphone", "Comfortable ear cushions"],
    Icon: Headphones,
  },
  {
    title: "Controllers",
    text: "Controllers that work with your PC and consoles.",
    from: "49.99",
    points: ["Wired and wireless", "Back paddles", "Long battery life"],
    Icon: Gamepad2,
  },
  {
    title: "Mouse Pads",
    text: "Smooth, large desk surfaces for steady mouse control.",
    from: "19.99",
    points: ["Large sizes", "Anti-slip rubber base", "Stitched edges"],
    Icon: RectangleHorizontal,
  },
  {
    title: "Gaming Chairs",
    text: "Ergonomic seats made for long sessions at your desk.",
    from: "189.99",
    points: ["Adjustable lumbar support", "Adjustable armrests", "Breathable materials"],
    Icon: Armchair,
  },
];

export default function Place() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-16">
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Product collections</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">
          Explore our gaming gear by category. All prices are in US dollars (USD).
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map(({ title, text, from, points, Icon }) => (
            <article key={title} className="flex flex-col rounded-xl border border-line bg-panel p-6">
              <span className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-violet/20 text-accent">
                <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h2 className="text-xl font-semibold text-white">{title}</h2>
              <p className="mt-1 text-muted">{text}</p>

              <ul className="mt-4 grid flex-1 content-start gap-2 text-sm text-slate-300">
                {points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Check size={16} className="shrink-0 text-teal" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <p className="text-sm text-muted">
                  From <span className="text-2xl font-extrabold text-accent">${from}</span> USD
                </p>
                <Link href="/pricing" className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline">
                  View prices
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-linear-to-br from-indigo-950 to-cyan-950 px-5 py-16 text-center">
        <h2 className="text-3xl font-bold text-white">Not sure what to pick?</h2>
        <p className="mx-auto mb-6 mt-3 max-w-md text-slate-300">
          Tell us what you play and what you use, and we will suggest suitable products.
        </p>
        <Link href="/contact" className="inline-block rounded-lg bg-accent px-6 py-3 font-bold text-ink hover:brightness-110">
          Contact us
        </Link>
      </section>
    </>
  );
}