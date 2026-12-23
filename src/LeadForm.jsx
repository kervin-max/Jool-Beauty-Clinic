import React, { useEffect, useRef, useState } from "react";

// Paste your form address here (for example from formspree.io) to receive inquiries by email.
const FORM_ENDPOINT = "";

export default function LeadForm({ facebook }) {
  const box = useRef(null);
  const [topic, setTopic] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const open = (e) => {
      const hit = e.target.closest(".service-card a, .service-card button, .promo-info a, .open-inquiry");
      if (!hit) return;
      e.preventDefault();
      setTopic(hit.dataset.topic || hit.closest("article")?.querySelector("h3")?.textContent || "");
      setNote("");
      box.current.showModal();
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);

  const send = async (e) => {
    e.preventDefault();
    const { name, phone, email } = Object.fromEntries(new FormData(e.target));
    setBusy(true);
    try {
      if (!FORM_ENDPOINT) {
        await navigator.clipboard.writeText(`Hi! I'm interested in ${topic}.\nName: ${name}\nPhone: ${phone}\nEmail: ${email}`);
        setNote("Copied, not sent yet. Open our Facebook page below and paste it in a message.");
      } else {
        const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ name, phone, email, treatment: topic }) });
        if (!res.ok) throw new Error();
        e.target.reset();
        setNote("Thank you! We received your inquiry.");
      }
    } catch {
      setNote("That didn't go through. Please call or message us instead.");
    }
    setBusy(false);
  };

  return (
    <dialog ref={box} className="lead" aria-labelledby="lead-title">
      <button type="button" className="close" aria-label="Close" onClick={() => box.current.close()}>×</button>
      <h2 id="lead-title">Ask about {topic || "a treatment"}</h2>
      <p>Leave your details and we’ll get back to you.</p>
      <form onSubmit={send}>
        <label>Name<input name="name" required autoComplete="name" /></label>
        <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
        <label>Email (optional)<input name="email" type="email" autoComplete="email" /></label>
        <label className="consent"><input type="checkbox" required />I agree to be contacted about my inquiry.</label>
        <button className="send" disabled={busy}>{FORM_ENDPOINT ? "Send inquiry" : "Copy my inquiry"}</button>
      </form>
      <p role="status">{note}</p>
      <a href={facebook} target="_blank" rel="noreferrer">Skip and message us on Facebook</a>
    </dialog>
  );
}
