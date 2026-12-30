import React, { useState } from "react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || !email.includes("@")) {
      setStatus({
        type: "error",
        text: "Please complete your name, a valid email address, and your message."
      });
      return;
    }

    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim()
        })
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus({ type: "error", text: json.error || "Unable to send inquiry." });
      } else {
        setStatus({
          type: "success",
          text: json.message || `Thanks, ${name.trim()}! Your inquiry has been received.`
        });
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setStatus({
        type: "error",
        text: "Could not reach the Node.js server. Make sure the server is running."
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="contact" className="section reveal">
      <span className="section-eyebrow">09 &mdash; Get in Touch</span>
      <h2 className="section-title">Contact Information</h2>
      <p className="body-prose">
        Use the contact form below to send an inquiry — submissions are validated and saved by the Node.js Express backend (<code>POST /api/contact</code>).
      </p>

      <div className="contact-grid">
        <div className="contact-details">
          <div>
            <div className="contact-item-label">Email</div>
            <div className="contact-item-value contact-pending">To be added from latest CV</div>
          </div>
          <div>
            <div className="contact-item-label">Phone</div>
            <div className="contact-item-value contact-pending">Optional &mdash; to be added</div>
          </div>
          <div>
            <div className="contact-item-label">Location / Availability</div>
            <div className="contact-item-value">
              Remote editorial &amp; consulting &middot; Australia / India / International
            </div>
          </div>
          <div>
            <div className="contact-item-label">LinkedIn</div>
            <div className="contact-item-value">
              <a
                href="https://www.linkedin.com/in/mangai-pitchai-editor-manager-b53964b/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn profile
              </a>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="contactName">Your Name</label>
            <input
              id="contactName"
              name="name"
              type="text"
              placeholder="Jane Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="contactEmail">Email Address</label>
            <input
              id="contactEmail"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label htmlFor="contactMessage">Message</label>
            <textarea
              id="contactMessage"
              name="message"
              rows="4"
              placeholder="Tell me about your editing, writing, or publication project..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>
          <button type="submit" className="btn-primary" disabled={submitting}>
            {submitting ? "Sending..." : "Send Inquiry"}
          </button>
          {status && (
            <div className={`form-status ${status.type}`} role="status" aria-live="polite">
              {status.text}
            </div>
          )}
        </form>
      </div>

      <footer className="page-footer">
        <span>&copy; {new Date().getFullYear()} Mangai Pitchai. Portfolio built with HTML, React &amp; Node.js.</span>
        <span>Accessible, responsive editorial architecture.</span>
      </footer>
    </section>
  );
}
