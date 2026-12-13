import Link from "next/link";
import {
  Mouse, Keyboard, Headphones, Gamepad2, Armchair, RectangleHorizontal,
  DollarSign, Truck, Receipt, RotateCcw, ShieldCheck, Mail, ShoppingBag,
} from "lucide-react";

export const metadata = {
  title: "Pricing | GameRoom",
  description: "Clear USD prices for gaming mice, keyboards, headsets, controllers, mouse pads and chairs.",
};
const ORDER_EMAIL = "support@GameRoom.com";
const products = [
  { name: "Nova Wireless Gaming Mouse", category: "Mouse", Icon: Mouse, price: 39.99, desc: "16,000 DPI sensor, 70-hour battery, 6 programmable buttons." },
  { name: "Forge Mechanical Keyboard", category: "Keyboard", Icon: Keyboard, price: 69.99, desc: "Hot-swappable switches, RGB backlight, aluminum frame." },
  { name: "Echo 7.1 Gaming Headset", category: "Headset", Icon: Headphones, price: 54.99, desc: "Virtual surround sound with a detachable noise-cancelling mic." },
  { name: "Titan Pro Controller", category: "Controller", Icon: Gamepad2, price: 49.99, desc: "Wired and wireless controller for PC and consoles, with back paddles." },
  { name: "Glide XL Mouse Pad", category: "Mouse pad", Icon: RectangleHorizontal, price: 19.99, desc: "900 x 400 mm cloth surface with anti-slip rubber base." },
  { name: "Apex Ergonomic Gaming Chair", category: "Chair", Icon: Armchair, price: 189.99, desc: "Adjustable lumbar support, 4D armrests, breathable mesh." },
];

const info = [
  { title: "Prices in USD", text: "All prices are in US dollars. No hidden fees.", Icon: DollarSign },
  { title: "Shipping", text: "Shipping cost is shown before you confirm your order. Orders are dispatched within 2 business days.", Icon: Truck },
  { title: "Taxes", text: "Applicable taxes, if any, are shown at checkout.", Icon: Receipt },
  { title: "30-day returns", text: "Return unused products in original packaging within 30 days.", Icon: RotateCcw },
  { title: "1-year warranty", text: "Every product includes a 1-year warranty.", Icon: ShieldCheck },
];

const money = (n) => `$${n.toFixed(2)}`;

export default function Pricing() {
  return (
    <>
      {/* Heading */}
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-16 text-center">
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Pricing</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
          Simple, transparent prices in US dollars (USD) for every product in our store.
        </p>
      </section>

      {/* Product cards */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(({ name, category, Icon, price, desc }) => (
            <article
              key={name}
              className="flex flex-col rounded-2xl border border-line bg-panel p-6 transition hover:border-accent/60"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-xl bg-violet/20 text-accent">
                  <Icon size={30} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">{category}</span>
              </div>

              <h2 className="mt-5 text-xl font-semibold text-white">{name}</h2>
              <p className="mt-2 flex-1 text-muted">{desc}</p>

              <div className="mt-6 border-t border-line pt-5">
                <p className="text-4xl font-extrabold text-accent">
                  {money(price)} <span className="text-base font-medium text-muted">USD</span>
                </p>
                <a
                  href={`mailto:${ORDER_EMAIL}?subject=${encodeURIComponent("Order request: " + name)}`}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 font-bold text-ink hover:brightness-110"
                >
                  <ShoppingBag size={18} aria-hidden="true" />
                  Order this product
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Price list table */}
      <section className="bg-deep">
        <div className="mx-auto max-w-4xl px-5 py-16">
          <h2 className="mb-6 text-center text-3xl font-bold text-white">Price list</h2>
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full min-w-[480px] text-left">
              <thead className="bg-panel text-sm text-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Product</th>
                  <th className="px-4 py-3 font-semibold">Category</th>
                  <th className="px-4 py-3 text-right font-semibold">Price (USD)</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.name} className="border-t border-line">
                    <td className="px-4 py-3 text-white">{p.name}</td>
                    <td className="px-4 py-3 text-muted">{p.category}</td>
                    <td className="px-4 py-3 text-right font-bold text-accent">{money(p.price)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Purchase info */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="mb-8 text-center text-3xl font-bold text-white">Before you buy</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {info.map(({ title, text, Icon }) => (
            <div key={title} className="rounded-xl border border-line bg-panel p-5">
              <span className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-violet/20 text-accent">
                <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-muted">
          For full details read our <Link href="/refund-policy" className="text-accent underline">Refund Policy</Link> and{" "}
          <Link href="/terms" className="text-accent underline">Terms &amp; Conditions</Link>.
        </p>
      </section>

      {/* CTA */}
      <section className="bg-linear-to-br from-indigo-950 to-cyan-950 px-5 py-16 text-center">
        <h2 className="text-3xl font-bold text-white">Have a question before you order?</h2>
        <p className="mx-auto mb-6 mt-3 max-w-md text-slate-300">
          Ask us about compatibility, delivery or anything else. We reply within 2 business days.
        </p>
        <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-bold text-ink hover:brightness-110">
          <Mail size={18} aria-hidden="true" />
          Contact us
        </Link>
      </section>
    </>
  );
}