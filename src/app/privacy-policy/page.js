import Link from "next/link";
import {
  Database, Settings2, Cookie, Share2, Clock, UserCheck, Lock, Baby, RefreshCw, Mail,
} from "lucide-react";

export const metadata = {
  title: "Privacy Policy | GameRoom",
  description: "How GameRoom collects, uses and protects your personal information.",
};

// Yahan apni ASLI details daalo (Footer, About, Contact jaisi hi)
const business = {
  name: "GameRoom",
  email: "support@GameRoom.com",
};

const LAST_UPDATED = "December 13, 2026";

const sections = [
  {
    id: "information-we-collect",
    title: "Information we collect",
    Icon: Database,
    body: (
      <>
        <p>We collect only the information needed to run our store and help you:</p>
        <ul>
          <li><strong>Information you give us:</strong> your name, email address, phone number, shipping address and message when you place an order or contact us.</li>
          <li><strong>Order information:</strong> the products you order, order amount and delivery details.</li>
          <li><strong>Payment information:</strong> payments are handled by our payment provider. We do not store your full card number on our website.</li>
          <li><strong>Technical information:</strong> your IP address, browser type, device type and the pages you visit, collected through cookies and similar tools.</li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    title: "How we use your information",
    Icon: Settings2,
    body: (
      <>
        <p>We use your information to:</p>
        <ul>
          <li>process, ship and support your orders, including returns and refunds;</li>
          <li>reply to your questions and requests;</li>
          <li>keep our website secure and prevent fraud;</li>
          <li>understand how our website is used and improve it;</li>
          <li>show relevant advertising, where permitted by law and your choices;</li>
          <li>meet our legal and tax obligations.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </>
    ),
  },
  {
    id: "cookies-and-advertising",
    title: "Cookies and advertising",
    Icon: Cookie,
    body: (
      <>
        <p>Cookies are small files stored on your device. We use them to keep the website working, remember your preferences and measure traffic.</p>
        <p>We may use third-party services such as Google Analytics and Google Ads. These services, including Google, may use cookies to show ads based on your previous visits to our website and to measure how well our ads perform.</p>
        <ul>
          <li>You can manage or turn off ad personalization in <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.</li>
          <li>You can block or delete cookies in your browser settings. Some parts of the website may not work properly if you do.</li>
        </ul>
      </>
    ),
  },
  {
    id: "sharing-information",
    title: "Sharing your information",
    Icon: Share2,
    body: (
      <>
        <p>We share information only when needed, with:</p>
        <ul>
          <li>delivery and logistics partners, so your order reaches you;</li>
          <li>payment providers, to process your payment;</li>
          <li>analytics and advertising providers, as described above;</li>
          <li>authorities, if the law requires it.</li>
        </ul>
        <p>These parties may only use your information to provide their services to us.</p>
      </>
    ),
  },
  {
    id: "data-retention",
    title: "How long we keep your data",
    Icon: Clock,
    body: (
      <p>We keep personal information only as long as needed for the purposes in this policy, including order records we must keep for tax and accounting. After that we delete it or make it anonymous.</p>
    ),
  },
  {
    id: "your-rights",
    title: "Your rights",
    Icon: UserCheck,
    body: (
      <>
        <p>Depending on where you live, you may have the right to:</p>
        <ul>
          <li>ask for a copy of the personal information we hold about you;</li>
          <li>ask us to correct or delete your information;</li>
          <li>object to or limit how we use it;</li>
          <li>withdraw your consent at any time.</li>
        </ul>
        <p>To use any of these rights, email us at <a href={`mailto:${business.email}`}>{business.email}</a>.</p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    Icon: Lock,
    body: (
      <p>We use reasonable technical and organizational measures, including HTTPS encryption, to protect your information. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.</p>
    ),
  },
  {
    id: "children",
    title: "Children's privacy",
    Icon: Baby,
    body: (
      <p>Our website is not directed to children under 13, and we do not knowingly collect their personal information. If you believe a child has given us information, contact us and we will delete it.</p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    Icon: RefreshCw,
    body: (
      <p>We may update this policy from time to time. The date at the top of this page shows when it was last changed. Please check it regularly.</p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-8 pt-16">
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-muted">Last updated: {LAST_UPDATED}</p>
        <p className="mt-4 max-w-3xl text-lg text-slate-300">
          This policy explains what personal information {business.name} collects, how we use it and the choices you have.
        </p>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-20 lg:grid-cols-4">
        {/* Table of contents */}
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 font-semibold text-white">On this page</p>
          <ul className="grid gap-2 text-sm">
            {sections.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} className="text-muted hover:text-accent">{title}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Content */}
        <div className="grid gap-5 lg:col-span-3">
          {sections.map(({ id, title, Icon, body }) => (
            <article key={id} id={id} className="scroll-mt-24 rounded-xl border border-line bg-panel p-6">
              <h2 className="mb-3 flex items-center gap-3 text-xl font-bold text-white">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-violet/20 text-accent">
                  <Icon size={22} aria-hidden="true" />
                </span>
                {title}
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