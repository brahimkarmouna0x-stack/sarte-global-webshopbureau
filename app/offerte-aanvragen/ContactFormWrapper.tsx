"use client";

import { useState } from "react";
import { ContactForm } from "@/components/contact/ContactForm";

export function ContactFormWrapper() {
  const [done, setDone] = useState<boolean>(false);

  if (done) {
    return (
      <div className="contact-form-section__success py-8 text-center" role="status">
        <h3 className="text-xl font-bold text-(--color-text)">Je bericht is doorgezet naar WhatsApp.</h3>
        <p className="text-sm text-(--color-text-secondary) mt-3 max-w-md mx-auto">
          We reageren binnenkort vanuit hetzelfde gesprek op WhatsApp. Werkt de doorverwijzing niet?
          Stuur ons dan direct een e-mail op{" "}
          <a href="mailto:info@sarteglobal.com" className="text-(--color-accent) underline">
            info@sarteglobal.com
          </a>
          .
        </p>
        <button
          type="button"
          className="btn btn-ghost mt-6"
          onClick={() => setDone(false)}
        >
          Nog een bericht versturen
        </button>
      </div>
    );
  }

  return <ContactForm onComplete={() => setDone(true)} autoFocus={false} />;
}
