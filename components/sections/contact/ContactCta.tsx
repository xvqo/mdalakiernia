"use client";

import { type ReactNode } from "react";
import { useShaderCanvas } from "@/lib/useShaderCanvas";
import { useScrollReveal } from "@/lib/useScrollReveal";
import "./contact.css";

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" />
  </svg>
);
const ArrowR = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
  </svg>
);

const CONTACTS: { href: string; icon: () => React.JSX.Element; label: string; value: string }[] = [
  { href: "tel:+48798913095", icon: PhoneIcon, label: "Damian", value: "+48 798 913 095" },
  { href: "tel:+48503545740", icon: PhoneIcon, label: "Kamil", value: "+48 503 545 740" },
  { href: "mailto:mdalakiernia@gmail.com", icon: MailIcon, label: "E-mail", value: "mdalakiernia@gmail.com" },
];

interface ContactCtaProps {
  kicker?: string;
  heading?: ReactNode;
  sub?: string;
  btnLabel?: string;
}

export function ContactCta({
  kicker = "Kontakt",
  heading = <>Masz projekt? <em>Wyceń</em> go u nas.</>,
  sub = "Prześlij zdjęcia elementów lub po prostu zadzwoń, odpowiemy z wyceną i terminem.",
  btnLabel = "Wyceń projekt",
}: ContactCtaProps = {}) {
  const ref = useScrollReveal<HTMLElement>();
  const shaderCanvas = useShaderCanvas();

  return (
    <section className="contact" ref={ref}>
      <div className="sc-contact" data-reveal="">
        <canvas className="cc-shader" ref={shaderCanvas} aria-hidden="true" suppressHydrationWarning
          data-shader="hero" data-mode="3" data-intensity="0.24" data-speed="1.6"
          data-accent="#ff0000" data-cx="0.5" data-cy="0.48" />
        <span className="cc-k"><b />{kicker}</span>
        <h3 className="cc-h">{heading}</h3>
        <p className="cc-sub">{sub}</p>

        <div className="cc-actions">
          <a className="cc-btn" href="/kontakt">
            {btnLabel}
            <span className="ar"><ArrowR /></span>
          </a>
        </div>

        <div className="cc-meta">
          {CONTACTS.map(({ href, icon: Icon, label, value }) => (
            <a key={href} className="cc-card" href={href}>
              <span className="ccm-k"><Icon /> {label}</span>
              <span className="ccm-v">{value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
