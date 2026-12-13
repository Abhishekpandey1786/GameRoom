import Link from "next/link";
import {
  FileText, UserCheck, Tag, ShoppingCart, Truck, RotateCcw, ShieldCheck,
  Ban, Copyright, Scale, RefreshCw, Gavel, Mail,
} from "lucide-react";

export const metadata = {
  title: "Terms & Conditions | GameRoom",
  description: "The terms for using the GameRoom website and buying our products.",
};

// Asli details daalo (Footer, About, Contact jaisi hi)
const business = {
  name: "GameRoom",
  email: "support@GameRoom.com",
};

const sections = [
  {
    id: "acceptance",
    title: "Acceptance of terms",
    Icon: FileText,
    body: (
      <p>By visiting or buying from {business.name}, you agree to these Terms & Conditions and our <Link href="/privacy-policy">Privacy Policy</Link>. If you do not agree, please do not use the website.</p>
    ),
  },
  {
    id: "eligibility",
    title: "Who can order",
    Icon: UserCheck,
    body: (
      <p>You must be at least 18 years old, or have permission from a parent or guardian, to place an order. You agree to give accurate and complete information when you order.</p>
    ),
  },
  {
    id: "products-pricing",
    title: "Products and pricing",
    Icon: Tag,
    body: (
      <>
        <p>We sell gaming hardware and accessories. We try to describe our products and show prices accurately, but mistakes can happen.</p>
        <ul>
          <li>All prices are in US dollars (USD).</li>
          <li>Shipping and applicable taxes are shown before you confirm your order.</li>
          <li>If a product or price was listed incorrectly, we may cancel the order and refund any payment you made.</li>
        </ul>
      </>
    ),
  },
  {
    id: "orders-payment",
    title: "Orders and payment",
    Icon: ShoppingCart,
    body: (
      <>
        <p>Your order is an offer to buy. We accept it when we confirm it by email. We may refuse or cancel an order if a product is out of stock, if we suspect fraud, or if there is a pricing or information error.</p>
        <p>Payment must be completed before we dispatch your order.</p>
      </>
    ),
  },
  {
    id: "shipping",
    title: "Shipping and delivery",
    Icon: Truck,
    body: (
      <p>Orders are dispatched within 2 business days. Delivery usually takes 5 to 10 business days depending on your location. Delivery times are estimates and may be affected by carriers, customs or events outside our control.</p>
    ),
  },
  {
    id: "returns",
    title: "Returns and refunds",
    Icon: RotateCcw,
    body: (
      <p>Returns and refunds are covered by our <Link href="/refund-policy">Refund Policy</Link>, which forms part of these terms.</p>
    ),
  },
  {
    id: "warranty",
    title: "Warranty",
    Icon: ShieldCheck,
    body: (
      <p>Every product includes a 1-year warranty against manufacturing defects, as described in our <Link href="/refund-policy#warranty">Refund Policy</Link>. This does not affect any rights you have under consumer protection law.</p>
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable use",
    Icon: Ban,
    body: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>use the website for any unlawful or fraudulent purpose;</li>
          <li>try to break, overload or gain unauthorized access to the website;</li>
          <li>copy, scrape or resell our content without permission.</li>
        </ul>
        <p>{business.name} does not offer gambling, betting or casino products or services.</p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    Icon: Copyright,
    body: (
      <p>The website content, including text, logos and design, belongs to {business.name} or its licensors and is protected by law. Product names and brands belong to their respective owners. You may not use them without permission.</p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    Icon: Scale,
    body: (
      <p>To the fullest extent allowed by law, {business.name} is not liable for indirect or consequential losses arising from the use of our website or products. Our total liability for any claim is limited to the amount you paid for the product concerned. Nothing in these terms limits rights that cannot be limited by law.</p>
    ),
  },
  {
    id: "changes",
    title: "Changes to these terms",
    Icon: RefreshCw,
    body: (
      <p>We may update these terms from time to time. The date at the top of this page shows the latest version. By continuing to use the website after a change, you accept the updated terms.</p>
    ),
  },
  {
    id: "contact",
    title: "Contact us",
    Icon: Mail,
    body: (
      <p>Questions about these terms? Contact {business.name} at <a href={`mailto:${business.email}`}>{business.email}</a></p>
    ),
  },
];

export default function Terms() {
  return (
    <PageBody
      title="Terms & Conditions"
      updated="December 13, 2026"
      intro={`These terms apply when you use the ${business.name} website and buy our products. Please read them carefully.`}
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