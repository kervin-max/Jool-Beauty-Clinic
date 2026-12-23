import React, { useEffect, useRef, useState } from "react";

const HUB = "https://reports.gallaghersresource.com";
const WORKSPACE = "seneres-dental"; // change if JOÓR has its own workspace
const SLUG = "inquiry";

function HubForm() {
  const frame = useRef(null);
  const [height, setHeight] = useState(700);

  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin !== HUB || e.source !== frame.current?.contentWindow) return;
      if (e.data?.type !== "rh-form:resize") return;
      const bottom = Math.ceil(e.data.cardBottom || 0);
      if (bottom) setHeight(bottom + 90);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return <iframe ref={frame} title="Inquiry form" src={`${HUB}/f/${WORKSPACE}/${SLUG}`}
    style={{ display: "block", width: "100%", border: 0, height }} />;
}

export default function LeadForm({ facebook }) {
  const box = useRef(null);
  const [topic, setTopic] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = (e) => {
      const hit = e.target.closest(".service-card a, .service-card button, .promo-info a, .open-inquiry");
      if (!hit) return;
      e.preventDefault();
      setTopic(hit.dataset.topic || hit.closest("article")?.querySelector("h3")?.textContent || "");
      setOpen(true);
      box.current.showModal();
    };
    document.addEventListener("click", show);
    return () => document.removeEventListener("click", show);
  }, []);

  return (
    <dialog ref={box} className="lead" aria-labelledby="lead-title" onClose={() => setOpen(false)}>
      <button type="button" className="close" aria-label="Close" onClick={() => box.current.close()}>×</button>
      <h2 id="lead-title">Ask about {topic || "a treatment"}</h2>
      {open && <HubForm />}
      <a href={facebook} target="_blank" rel="noreferrer">Skip and message us on Facebook</a>
    </dialog>
  );
}