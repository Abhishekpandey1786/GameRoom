import Link from "next/link";
import {
  RotateCcw, ClipboardCheck, PackageX, Truck, Banknote, Ban, ShieldCheck, Mail,
} from "lucide-react";

export const metadata = {
  title: "Refund Policy | GameRoom",
  description: "GameRoom returns, refunds, damaged items and warranty information.",
};

// Asli details daalo (Footer, About, Contact jaisi hi)
const business = { name: "GameRoom", email: "support@GameRoom.com" };

const sections = [
  {
    id: "returns",
    title: "30-day returns",
    Icon: RotateCcw,
    body: (
      <p>You may return a product within <strong>30 days of delivery</strong> for a refund, if you are not satisfied with it. All prices and refunds are in US dollars (USD).</p>
    ),
  },
  {
    id: "eligibility",
    title: "What can be returned",
    Icon: ClipboardCheck,
    body: (
      <>
        <p>To be eligible for a return, the product must be:</p>
        <ul>
          <li>unused and in the same condition you received it;</li>
          <li>in its original packaging with all accessories, manuals and parts;</li>
          <li>accompanied by your order number or proof of purchase.</li>
        </ul>
        <p>We cannot accept returns of products that show signs of use, damage caused after delivery, or missing parts.</p>
      </>
    ),
  },
  {
    id: "damaged",
    title: "Damaged or incorrect items",
    Icon: PackageX,
    body: (
      <>
        <p>If your product arrives damaged, defective or is not what you ordered, email us within <strong>7 days of delivery</strong> with your order number and clear photos of the item and packaging.</p>
        <p>We will replace the product or refund you in full, and we will cover the return shipping cost in this case.</p>
      </>
    ),
  },
  {
    id: "how-to-return",
    title: "How to start a return",
    Icon: Truck,
    body: (
      <>
        <ul>
          <li>Email <a href={`mailto:${business.email}`}>{business.email}</a> or use our <Link href="/contact">Contact page</Link> with your order number and the reason for return.</li>
          <li>We will reply within 2 business days with return instructions.</li>
          <li>Pack the product securely in its original packaging and ship it to the address we provide.</li>
        </ul>
        <p>For change-of-mind returns, the customer pays the return shipping cost. Please do not send products back without contacting us first.</p>
      </>
    ),
  },
  {
    id: "refunds",
    title: "When you get your refund",
    Icon: Banknote,
    body: (
      <>
        <p>After we receive and inspect your return, we will email you to confirm the result. Approved refunds are sent to your <strong>original payment method within 5 to 10 business days</strong>.</p>
        <p>Your bank or card provider may need extra time to show the refund in your account.</p>
      </>
    ),
  },
  {
    id: "cancellations",
    title: "Order cancellations",
    Icon: Ban,
    body: (
      <p>You can cancel an order before it is dispatched, which usually happens within 2 business days. Email us as soon as possible with your order number. If the order has already shipped, you can return it under the rules above.</p>
    ),
  },
  {
    id: "warranty",
    title: "1-year warranty",
    Icon: ShieldCheck,
    body: (
      <>
        <p>Every product comes with a <strong>1-year warranty</strong> against manufacturing defects, starting from the delivery date.</p>
        <p>The warranty does not cover damage from misuse, accidents, liquid, unauthorized repairs or normal wear and tear. To make a warranty claim, contact us with your order number and a description of the problem.</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    Icon: Mail,
    body: (
      <p>Questions about returns or refunds? Contact {business.name} at <a href={`mailto:${business.email}`}>{business.email}</a> or write to us at {business.address}.</p>
    ),
  },
];

export default function RefundPolicy() {
  return (
    <PageBody
      title="Refund Policy"
      updated="December 13, 2026"
      intro={`This policy explains how returns, refunds and warranty claims work at ${business.name}.`}
    />
  );
}

function PageBody({ title, updated, intro }) {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-8 pt-16">
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 text-muted">Last updated: {updated}</p>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">{intro}</p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 lg:grid-cols-4">
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 font-semibold text-white">On this page</p>
          <ul className="grid gap-2 text-sm">
            {sections.map(({ id, title: t }) => (
              <li key={id}>
                <a href={`#${id}`} className="text-muted hover:text-accent">{t}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid gap-5 lg:col-span-3">
          {sections.map(({ id, title: t, Icon, body }) => (
            <article key={id} id={id} className="scroll-mt-24 rounded-xl border border-line bg-panel p-6">
              <h2 className="mb-3 flex items-center gap-3 text-xl font-bold text-white">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-violet/20 text-accent">
                  <Icon size={22} aria-hidden="true" />
                </span>
                {t}
              </h2>
              <div className="grid gap-3 text-muted [&_a]:text-accent [&_a]:underline [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-white [&_ul]:grid [&_ul]:gap-2">
                {body}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}