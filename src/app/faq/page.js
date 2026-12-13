import Link from "next/link";
import { ShoppingBag, Truck, RotateCcw, LifeBuoy, ChevronDown, Mail } from "lucide-react";

export const metadata = {
  title: "FAQ | GameRoom",
  description: "Answers about GameRoom products, USD pricing, shipping, returns, warranty and support.",
};

// Jawab wahi likho jo aap sach me follow karte ho. Ye Refund Policy, Pricing aur About se match hona chahiye.
const groups = [
  {
    title: "Products and pricing",
    Icon: ShoppingBag,
    items: [
      { q: "What products do you sell?", a: "We sell gaming hardware and accessories: mice, keyboards, headsets, controllers, mouse pads and gaming chairs for PC and console players." },
      { q: "Are your prices in USD?", a: "Yes. All prices on our website are in US dollars (USD). Shipping and applicable taxes are shown before you confirm your order." },
      { q: "Do you sell gambling or betting products?", a: "No. GameRoom sells only gaming hardware and accessories. We do not offer gambling, betting or casino products of any kind." },
      { q: "Are your products original?", a: "Yes. We sell genuine products and do not sell counterfeit or unofficial copies of branded goods." },
    ],
  },
  {
    title: "Shipping",
    Icon: Truck,
    items: [
      { q: "How long does it take to ship my order?", a: "Orders are dispatched within 2 business days after we confirm your order." },
      { q: "How long does delivery take?", a: "Delivery usually takes 5 to 10 business days depending on your location." },
      { q: "How much does shipping cost?", a: "The shipping cost depends on your location and the products ordered. It is shown before you confirm your order." },
    ],
  },
  {
    title: "Returns and warranty",
    Icon: RotateCcw,
    items: [
      { q: "Can I return a product?", a: "Yes. You can return unused products in their original packaging within 30 days of delivery for a refund. See our Refund Policy for details." },
      { q: "What if my item arrives damaged or incorrect?", a: "Email us within 7 days with photos of the item and your order details. We will replace it or refund you." },
      { q: "Do products come with a warranty?", a: "Yes. Every product includes a 1-year warranty against manufacturing defects." },
    ],
  },
  {
    title: "Support",
    Icon: LifeBuoy,
    items: [
      { q: "How can I contact support?", a: "Use our Contact page or email us. We reply within 2 business days." },
      { q: "Can you help me choose a product?", a: "Yes. Tell us what you play and what you use (PC or console) and we will suggest suitable products." },
    ],
  },
];

export default function FAQ() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-16">
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Frequently asked questions</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">
          Quick answers about our products, pricing, shipping, returns and support.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-16">
        {groups.map(({ title, Icon, items }) => (
          <div key={title} className="mb-10">
            <h2 className="mb-4 flex items-center gap-3 text-2xl font-bold text-white">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-violet/20 text-accent">
                <Icon size={22} aria-hidden="true" />
              </span>
              {title}
            </h2>
            <div className="grid gap-3">
              {items.map(({ q, a }) => (
                <details key={q} className="group rounded-lg border border-line bg-panel px-5 py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white [&::-webkit-details-marker]:hidden">
                    {q}
                    <ChevronDown size={20} className="shrink-0 text-accent transition group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <p className="mt-3 text-muted">{a}</p>
                </details>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="bg-linear-to-br from-indigo-950 to-cyan-950 px-5 py-16 text-center">
        <h2 className="text-3xl font-bold text-white">Still have a question?</h2>
        <p className="mx-auto mb-6 mt-3 max-w-md text-slate-300">
          Write to us and we will get back to you within 2 business days.
        </p>
        <Link href="/contact" className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-bold text-ink hover:brightness-110">
          <Mail size={18} aria-hidden="true" />
          Contact us
        </Link>
      </section>
    </>
  );
}