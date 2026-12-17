import { useState } from "react";
import emailjs from "@emailjs/browser";
import { AnimatedText } from "../components/Editorial.jsx";
import { Mail, Send } from "../components/Icons.jsx";
import { ABOUT_COPY } from "../data/profile.js";

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const hasForm = Boolean(serviceId && templateId && publicKey);

export default function Contact() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");

  async function send(event) {
    event.preventDefault();
    if (!hasForm || busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name")).trim();
    const email = String(data.get("email")).trim();
    const message = String(data.get("message")).trim();
    if (name.length < 2 || message.length < 10) {
      setStatus("Please enter a name and a message of at least 10 characters.");
      return;
    }
    setBusy(true);
    setStatus("Sending…");
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: name,
          from_email: email,
          message,
          to_email: ABOUT_COPY.email,
        },
        publicKey
      );
      form.reset();
      setStatus("Message sent. Thanks for getting in touch.");
    } catch {
      setStatus("The message couldn’t be sent. Please use the email link instead.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      className="wrap contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-inner">
        <div className="contact-copy">
          <p className="eyebrow">Contact</p>
          <AnimatedText as="h2" id="contact-title" text="Get in touch" />
          <p className="contact-lead">
            Tell me what you’re working on or what you’d like to build.
          </p>
          <a className="button secondary" href={`mailto:${ABOUT_COPY.email}`}>
            <Mail size={15} />
            <span>{ABOUT_COPY.email}</span>
          </a>
        </div>
        {hasForm && (
          <form className="contact-form" onSubmit={send}>
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                minLength={2}
                maxLength={120}
                required
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={4}
                minLength={10}
                maxLength={4000}
                required
              />
            </label>
            <button className="button primary" type="submit" disabled={busy}>
              <Send size={15} />
              <span>{busy ? "Sending…" : "Send message"}</span>
            </button>
            <p role="status">{status}</p>
          </form>
        )}
      </div>
    </section>
  );
}
