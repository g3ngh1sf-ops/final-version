"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type RecaptchaParameters = {
  sitekey: string;
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
};

declare global {
  interface Window {
    grecaptcha?: {
      render: (container: HTMLElement, parameters: RecaptchaParameters) => number;
      reset: (widgetId?: number) => void;
    };
  }
}

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();

function EmailIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2"/><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>;
}

function PhoneIcon() {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 3h3l2 5-2 1.5a15 15 0 0 0 4.5 4.5L16 12l5 2v3c0 1.1-.9 2-2 2C10.7 19 5 13.3 5 5c0-1.1.9-2 2-2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>;
}

export function ContactPageGate() {
  const [verified, setVerified] = useState(false);
  const [apiReady, setApiReady] = useState(false);
  const [error, setError] = useState("");
  const widgetContainer = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);

  useEffect(() => {
    if (!siteKey || !apiReady || !widgetContainer.current || !window.grecaptcha || widgetId.current !== null) {
      return;
    }

    try {
      widgetId.current = window.grecaptcha.render(widgetContainer.current, {
        sitekey: siteKey,
        callback: () => {
          setError("");
          setVerified(true);
        },
        "expired-callback": () => {
          setVerified(false);
          setError("The check expired. Please complete it again.");
        },
        "error-callback": () => {
          setVerified(false);
          setError("The check could not connect. Check your connection and try again.");
        },
      });
    } catch {
      setError("The check could not load. Please try again.");
    }
  }, [apiReady]);

  function retryCheck() {
    setError("");

    if (window.grecaptcha && widgetId.current !== null) {
      window.grecaptcha.reset(widgetId.current);
      return;
    }

    window.location.reload();
  }

  return (
    <main id="main">
      {siteKey && (
        <Script
          id="google-recaptcha-v2"
          src="https://www.google.com/recaptcha/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setApiReady(true)}
          onError={() => setError("The check could not load. Check your connection and try again.")}
        />
      )}

      <div className={`contact-captcha-screen${verified ? " contact-captcha-screen-dismissed" : ""}`}>
        <section className="contact-captcha-card" role="dialog" aria-modal={!verified} aria-labelledby="contact-captcha-title">
          <p className="eyebrow">Contact page</p>
          <h1 id="contact-captcha-title">Verify you’re human</h1>
          <p>Complete the check to continue.</p>

          {!siteKey ? (
            <p className="contact-captcha-error" role="alert">
              Add <code>NEXT_PUBLIC_RECAPTCHA_SITE_KEY</code> to your environment and rebuild the site.
            </p>
          ) : (
            <>
              <div className="contact-captcha-widget-frame">
                <div ref={widgetContainer} className="contact-captcha-widget" />
              </div>
              {error && (
                <div className="contact-captcha-error" role="alert">
                  <p>{error}</p>
                  <button type="button" onClick={retryCheck}>Try again</button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {verified && (
        <div className="wrap inner-page">
          <section className="inner-hero" aria-labelledby="contact-title">
            <div className="inner-hero-copy">
              <p className="eyebrow">Contact the page author</p>
              <h1 id="contact-title">Got a note from Leonida?</h1>
              <p>Questions, corrections, or a favorite detail from the launch? Send a message to the fictional sample author behind this fan-made page.</p>
            </div>
          </section>

          <section className="contact-panel" aria-labelledby="get-in-touch">
            <h2 id="get-in-touch">Get in touch</h2>
            <p>Email is the best way to reach the sample author.</p>
            <ul className="contact-list">
              <li><span className="contact-icon"><EmailIcon /></span><div><span className="contact-label">Email</span><span className="contact-value"><a href="mailto:g3ngh1s.f@gmail.com">g3ngh1s.f@gmail.com</a></span></div></li>
              <li><span className="contact-icon"><PhoneIcon /></span><div><span className="contact-label">Phone · fictional sample</span><span className="contact-value"><a href="tel:+12025550147">+1 (202) 555-0147</a></span></div></li>
            </ul>
          </section>

          <p className="independent-note"><strong>Sample details:</strong> This is a fictional profile. The phone number is reserved for fictional use; replace it with real contact details only if you want to publish them.</p>
        </div>
      )}
    </main>
  );
}
