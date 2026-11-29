import type { Metadata } from "next";
import { Reveal } from "@/app/components/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the fictional sample author of Leonida Field Notes.",
};

function EmailIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2"/><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>;
}

function PhoneIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 3h3l2 5-2 1.5a15 15 0 0 0 4.5 4.5L16 12l5 2v3c0 1.1-.9 2-2 2C10.7 19 5 13.3 5 5c0-1.1.9-2 2-2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>;
}

export default function ContactPage() {
  return (
    <main id="main" className="wrap inner-page">
      <section className="inner-hero" aria-labelledby="contact-title"><div className="inner-hero-copy"><p className="eyebrow">Contact the page author</p><h1 id="contact-title">Got a note from Leonida?</h1><p>Questions, corrections, or a favorite detail from the launch? Send a message to the fictional sample author behind this fan-made page.</p></div></section>
      <Reveal><section className="contact-panel" aria-labelledby="get-in-touch"><h2 id="get-in-touch">Get in touch</h2><p>Email is the best way to reach the sample author.</p><ul className="contact-list">
        <li><span className="contact-icon"><EmailIcon/></span><div><span className="contact-label">Email</span><span className="contact-value"><a href="mailto:g3ngh1s.f@gmail.com">g3ngh1s.f@gmail.com</a></span></div></li>
        <li><span className="contact-icon"><PhoneIcon/></span><div><span className="contact-label">Phone · fictional sample</span><span className="contact-value"><a href="tel:+12025550147">+1 (202) 555-0147</a></span></div></li>
      </ul></section></Reveal>
      <Reveal><p className="independent-note"><strong>Sample details:</strong> This is a fictional profile. The phone number is reserved for fictional use; replace it with real contact details only if you want to publish them.</p></Reveal>
    </main>
  );
}
