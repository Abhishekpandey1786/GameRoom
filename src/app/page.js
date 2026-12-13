import Link from "next/link";
import {
  Mouse, Keyboard, Headphones, Gamepad2, Armchair, RectangleHorizontal,
  DollarSign, RotateCcw, ShieldCheck, Mail,
  Search, CreditCard, Truck, BadgeCheck, Tag, LifeBuoy,
} from "lucide-react";

const categories = [
  { title: "Gaming Mice", text: "Lightweight wired and wireless mice with high-precision sensors.", Icon: Mouse },
  { title: "Keyboards", text: "Mechanical and compact keyboards with fast, responsive switches.", Icon: Keyboard },
  { title: "Headsets", text: "Clear surround sound and a comfortable fit for long sessions.", Icon: Headphones },
  { title: "Controllers", text: "Wired and wireless controllers for PC and consoles.", Icon: Gamepad2 },
  { title: "Mouse Pads", text: "Smooth, large desk mats with anti-slip bases.", Icon: RectangleHorizontal },
  { title: "Gaming Chairs", text: "Ergonomic seating with lumbar and armrest support.", Icon: Armchair },
];

const products = [
  { name: "Nova Wireless Gaming Mouse", price: "39.99", note: "16,000 DPI, 70-hour battery", Icon: Mouse },
  { name: "Forge Mechanical Keyboard", price: "69.99", note: "Hot-swappable switches, RGB", Icon: Keyboard },
  { name: "Echo 7.1 Gaming Headset", price: "54.99", note: "Surround sound, detachable mic", Icon: Headphones },
  { name: "Titan Pro Controller", price: "49.99", note: "PC and console, back paddles", Icon: Gamepad2 },
];

const steps = [
  { title: "Choose your gear", text: "Browse the pricing page and pick products that fit your setup.", Icon: Search },
  { title: "Check out in USD", text: "The price you see is the price you pay. Shipping and tax show at checkout.", Icon: CreditCard },
  { title: "We ship it", text: "Orders are dispatched within 2 business days.", Icon: Truck },
  { title: "Return if needed", text: "Not happy? Return unused items within 30 days.", Icon: RotateCcw },
];

const strip = [
  { t: "USD pricing", s: "No hidden fees", Icon: DollarSign },
  { t: "30-day returns", s: "On unused products", Icon: RotateCcw },
  { t: "1-year warranty", s: "On every product", Icon: ShieldCheck },
  { t: "Email support", s: "Replies within 2 business days", Icon: Mail },
];

const features = [
  { t: "Gear that is tested", s: "We choose products for build quality, comfort and real everyday use.", Icon: BadgeCheck },
  { t: "Clear pricing", s: "Transparent USD pricing. What you see on the pricing page is what you pay.", Icon: Tag },
  { t: "Helpful support", s: "Questions about compatibility or your order? Write to us and we will help.", Icon: LifeBuoy },
];

const faqs = [
  ["What do you sell?", "Gaming hardware and accessories such as mice, keyboards, headsets, controllers, mouse pads and chairs."],
  ["Which currency are prices in?", "All prices are in US dollars (USD)."],
  ["Can I return a product?", "Yes. Unused products in original packaging can be returned within 30 days for a refund."],
  ["Do you sell gambling or betting products?", "No. GameRoom sells only gaming hardware and accessories."],
];

const card = "rounded-xl border border-line bg-panel p-5";
const textLink = "font-semibold text-accent border-b border-transparent hover:border-accent";

function IconBox({ Icon }) {
  return (
    <span className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-violet/20 text-accent">
      <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
    </span>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero: website ki ekmatra image (public/images2.jpg) */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden sm:min-h-[580px]">
        <img src="/images2.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/80 sm:bg-linear-to-r sm:from-ink/95 sm:via-ink/60 sm:to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-5 py-20">
          <p className="mb-5 inline-block rounded-full border border-teal px-3 py-1 text-sm text-teal">
            Gaming gear store
          </p>
          <h1 className="max-w-[16ch] text-4xl font-extrabold leading-tight text-white sm:text-6xl">
            Upgrade your gaming setup
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            Shop quality mice, keyboards, headsets, controllers and chairs for PC and console
            players. Clear USD pricing, easy returns and a 1-year warranty on every product.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/pricing" className="rounded-lg bg-accent px-6 py-3 font-bold text-ink hover:brightness-110">
              Shop Products
            </Link>
            <Link href="/about" className="rounded-lg border border-line px-6 py-3 font-semibold text-white hover:bg-white/5">
              About GameRoom
            </Link>
          </div>
        </div>
      </section>

      {/* Strip */}
      <section className="relative mx-auto -mt-9 max-w-6xl px-5">
        <div className="grid overflow-hidden rounded-xl border border-line bg-panel sm:grid-cols-2 lg:grid-cols-4">
          {strip.map(({ t, s, Icon }) => (
            <div key={t} className="flex items-center gap-3 border-b border-line p-5 last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
              <Icon size={28} strokeWidth={1.8} className="shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-bold text-white">{t}</p>
                <p className="text-sm text-muted">{s}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-3xl font-bold text-white">Shop by category</h2>
        <p className="mb-8 mt-2 text-muted">Everything you need for a complete gaming setup.</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(({ title, text, Icon }) => (
            <div key={title} className={card}>
              <IconBox Icon={Icon} />
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="bg-deep">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-3xl font-bold text-white">Popular products</h2>
              <p className="mt-2 text-muted">Prices are in US dollars (USD).</p>
            </div>
            <Link href="/pricing" className={textLink}>See all pricing</Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.map(({ name, price, note, Icon }) => (
              <div key={name} className={card}>
                <IconBox Icon={Icon} />
                <h3 className="text-lg font-semibold text-white">{name}</h3>
                <p className="mt-1 text-muted">{note}</p>
                <p className="mt-3 text-2xl font-extrabold text-accent">${price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="mb-8 text-3xl font-bold text-white">How ordering works</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, text, Icon }) => (
            <div key={title} className={card}>
              <IconBox Icon={Icon} />
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="bg-deep">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="mb-8 text-3xl font-bold text-white">Why choose GameRoom?</h2>
          <div className="mb-8 grid gap-5 md:grid-cols-3">
            {features.map(({ t, s, Icon }) => (
              <div key={t} className={card}>
                <IconBox Icon={Icon} />
                <h3 className="text-lg font-semibold text-white">{t}</h3>
                <p className="mt-1 text-muted">{s}</p>
              </div>
            ))}
          </div>
          <Link href="/about" className={textLink}>Learn more about us</Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="mb-8 text-3xl font-bold text-white">Common questions</h2>
        <div className="mb-8 grid max-w-3xl gap-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-lg border border-line bg-panel px-5 py-4">
              <summary className="cursor-pointer font-semibold text-white">{q}</summary>
              <p className="mt-2 text-muted">{a}</p>
            </details>
          ))}
        </div>
        <Link href="/faq" className={textLink}>Read all FAQs</Link>
      </section>

      {/* CTA */}
      <section className="bg-linear-to-br from-indigo-950 to-cyan-950 px-5 py-20 text-center">
        <h2 className="text-3xl font-bold text-white">Ready to upgrade your setup?</h2>
        <p className="mx-auto mb-6 mt-3 max-w-md text-slate-300">
          Pick your gear today and get ready for your next session.
        </p>
        <Link href="/pricing" className="inline-block rounded-lg bg-accent px-6 py-3 font-bold text-ink hover:brightness-110">
          View pricing
        </Link>
      </section>
    </>
  );
}