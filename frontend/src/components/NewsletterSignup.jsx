import { useState } from "react";
import { Diamond } from "lucide-react";
import "./NewsletterSignup.css";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const subscribe = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Please check your email address.");
      setStatus(result.message || "Thank you for subscribing to The Jewel by Ajay.");
      setEmail("");
    } catch (error) {
      setStatus(error.message || "We could not connect just now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="newsletter-signup" id="newsletter">
      <h2>Subscribe to Newsletters</h2>
      <p>We look forward to welcoming you to the extraordinary world of Harry Winston, where our legacy becomes yours.</p>
      <form className="newsletter-signup-form" onSubmit={subscribe}>
        <label className="sr-only" htmlFor="newsletter-signup-email">Email address</label>
        <input id="newsletter-signup-email" type="email" required placeholder="Email" value={email} onChange={(event) => setEmail(event.target.value)} />
        <button type="submit" disabled={submitting}>{submitting ? "Submitting…" : "Subscribe"}</button>
      </form>
      {status && <p className="newsletter-signup-status" role="status">{status}</p>}
      <div className="newsletter-signup-ornament" aria-hidden="true">
        <span>·</span><Diamond size={12} /><span>·</span><Diamond size={12} /><span>·</span><Diamond size={12} /><span>·</span>
      </div>
    </section>
  );
}
