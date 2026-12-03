# Contact page reCAPTCHA gate

- **Intent:** Ask visitors to complete a CAPTCHA before entering the contact page.
- **Goals:** Keep the existing static Next.js export and GitHub Pages deployment; show a plain white, full-screen Google reCAPTCHA v2 checkbox gate on the contact route; reveal the existing contact page after the checkbox succeeds.
- **Non-goals and limits:** This is a browser-side access gate, not secure access control. The contact data remains recoverable from the static site and its JavaScript. No server-side token verification or secret key is included.
- **Approaches:** A server-verified gate would require a backend and a hosting change; a browser-side checkbox keeps the current hosting and offers a lightweight UI gate. The user chose the browser-side checkbox to preserve static hosting.
- **Configuration:** Read the public Google reCAPTCHA v2 site key from `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`. No secret key belongs in this static app. If the site key is missing, show a clear configuration message and keep the contact details hidden.
- **Implementation calls:** On successful CAPTCHA completion, reveal the existing contact page for the current page view. On expiry or failure, return to the gate and allow retry. Use accessible status text and a visible error state.
