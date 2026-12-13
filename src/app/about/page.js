import Link from "next/link";
import {
  Mouse, Keyboard, Headphones, Gamepad2, Armchair,
  BadgeCheck, Eye, LifeBuoy, ShieldCheck, Ban,
  MapPin, Mail, Phone,
} from "lucide-react";

export const metadata = {
  title: "About | GameRoom",
  description: "GameRoom is an online store for gaming mice, keyboards, headsets, controllers and chairs.",
};

// Yahan apni ASLI business details daalo (Footer aur Contact page jaisi hi)
const business = {
  email: "support@yourdomain.com",
  phone: "+91-00000-00000",
  address: "Your full business address, City, State, PIN, Country",
};

const offers = [
  { title: "Mice and keyboards", text: "Precise, responsive input gear for fast-paced games.", Icon: Mouse },
  { title: "Headsets", text: "Clear sound and a comfortable fit for long sessions.", Icon: Headphones },
  { title: "Controllers", text: "Wired and wireless options for PC and consoles.", Icon: Gamepad2 },
  { title: "Chairs and desk gear", text: "Ergonomic seating and mouse pads for a better setup.", Icon: Armchair },
];

const values = [
  { title: "Quality first", text: "We choose products for build quality, comfort and real everyday use.", Icon: BadgeCheck },
  { title: "Honest information", text: "Product descriptions, prices and policies say exactly what they mean.", Icon: Eye },
  { title: "Helpful support", text: "Questions about compatibility or your order? We reply by email within 2 business days.", Icon: LifeBuoy },
  { title: "Buyer protection", text: "30-day returns on unused items and a 1-year warranty on every product.", Icon: ShieldCheck },
];

const card = "rounded-xl border border-line bg-panel p-5";

function IconBox({ Icon }) {
  return (
    <span className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-violet/20 text-accent">
      <Icon size={26} strokeWidth={1.8} aria-hidden="true" />
    </span>
  );
}

export default function About() {
  return (
    <>
      {/* Intro */}
      <section className="mx-auto max-w-6xl px-5 pb-12 pt-16">
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">About GameRoom</h1>
        <p className="mt-5 max-w-2xl text-lg text-slate-300">
          GameRoom is an online store for gaming hardware and accessories. We help PC and
          console players build a setup that is comfortable, reliable and fairly priced.
        </p>
        <p className="mt-4 max-w-2xl text-muted">
          Our goal is simple: make it easy to find good gaming gear, understand exactly what you
          are buying, and get help if something is not right.
        </p>
      </section>

      {/* What we offer */}
      <section className="bg-deep">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-3xl font-bold text-white">What we offer</h2>
          <p className="mb-8 mt-2 text-muted">Everything you need for a complete gaming setup.</p>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {offers.map(({ title, text, Icon }) => (
              <div key={title} className={card}>
                <IconBox Icon={Icon} />
                <h3 className="text-lg font-semibold text-white">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="mb-8 text-3xl font-bold text-white">How we work</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ title, text, Icon }) => (
            <div key={title} className={card}>
              <IconBox Icon={Icon} />
              <h3 className="text-lg font-semibold text-white">{title}</h3>
              <p className="mt-1 text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What we do not sell */}
      <section className="bg-deep">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-14 sm:flex-row sm:items-center">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-lg bg-violet/20 text-accent">
            <Ban size={28} aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-2xl font-bold text-white">What we do not sell</h2>
            <p className="mt-2 max-w-3xl text-muted">
              GameRoom sells only legal gaming hardware and accessories. We do not offer gambling,
              betting or casino products of any kind, and we do not sell counterfeit or unofficial copies of branded goods.
            </p>
          </div>
        </div>
      </section>

      {/* Business details */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="mb-6 text-3xl font-bold text-white">Business details</h2>
        <div className="grid max-w-2xl gap-4 text-muted">
          <p className="flex items-start gap-3">
            <Mail size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <a href={`mailto:${business.email}`} className="hover:text-white">{business.email}</a>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-linear-to-br from-indigo-950 to-cyan-950 px-5 py-16 text-center">
        <h2 className="text-3xl font-bold text-white">Ready to upgrade your setup?</h2>
        <p className="mx-auto mb-6 mt-3 max-w-md text-slate-300">
          Browse our products with clear USD pricing, or write to us with any question.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/pricing" className="rounded-lg bg-accent px-6 py-3 font-bold text-ink hover:brightness-110">
            View pricing
          </Link>
          <Link href="/contact" className="rounded-lg border border-line px-6 py-3 font-semibold text-white hover:bg-white/5">
            Contact us
          </Link>
        </div>
      </section>
    </>
  );
}