import Link from "next/link";
import { Gamepad2, Mail, MapPin, Phone, ShieldCheck, FileText, RotateCcw } from "lucide-react";
const business = {
  email: "support@GameRoom.com",
};

const policyLinks = [
  { href: "/privacy-policy", label: "Privacy Policy", Icon: ShieldCheck },
  { href: "/terms", label: "Terms & Conditions", Icon: FileText },
  { href: "/refund-policy", label: "Refund Policy", Icon: RotateCcw },
  { href: "/contact", label: "Contact", Icon: Mail },
];

const rowClass = "flex items-start gap-3";
const iconClass = "mt-0.5 shrink-0 text-accent";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-panel">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
        {/* Brand */}
        <div>
          <p className="flex items-center gap-2 text-xl font-extrabold text-accent">
            <Gamepad2 size={26} aria-hidden="true" />
            GameRoom
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Gaming gear for PC and console players: mice, keyboards, headsets,
            controllers and more, with clear USD pricing.
          </p>
        </div>

        {/* Policy links */}
        <nav aria-label="Footer" className="grid content-start gap-3 text-sm">
          <p className="font-semibold text-white">Information</p>
          {policyLinks.map(({ href, label, Icon }) => (
            <Link key={href} href={href} className="flex items-center gap-3 text-muted transition hover:text-white">
              <Icon size={18} className="text-accent" aria-hidden="true" />
              {label}
            </Link>
          ))}
        </nav>

        {/* Business details */}
        <div className="grid content-start gap-3 text-sm text-muted">
          <p className="font-semibold text-white">Contact us</p>
          <p className={rowClass}>
            <Mail size={18} className={iconClass} aria-hidden="true" />
            <a href={`mailto:${business.email}`} className="hover:text-white">{business.email}</a>
          </p>
        </div>
      </div>

      <p className="border-t border-line px-5 py-4 text-center text-xs text-muted">
        ©2026 GameRoom. All rights reserved. Prices are in USD.
      </p>
    </footer>
  );
}