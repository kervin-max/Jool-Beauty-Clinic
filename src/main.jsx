import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight, Menu, X, MapPin, Phone, Facebook,
  Search
} from "lucide-react";
import "./styles.css";
import { services, promos } from "./prices.js";
import LeadForm from "./LeadForm.jsx";

const PHONE = "0981 155 8956";
const TEL = "tel:+639811558956";
const FACEBOOK = "https://www.facebook.com/profile.php?id=61594534281716";

const categories = [
  { id: "all", label: "All services" },
  { id: "facials", label: "Facials" },
  { id: "microneedling", label: "Microneedling" },
  { id: "peels", label: "Chemical peels" },
  { id: "laser", label: "Laser" },
  { id: "body", label: "Body & lifting" },
  { id: "specialty", label: "Specialty care" },
];

const comparisonRows = [
  { label: "Treatment method", peel: "Exfoliates the skin’s surface using a chemical solution to remove dead skin cells and promote skin renewal.", laser: "Uses fractional laser energy to create controlled micro-injuries in the skin, stimulating collagen repair and deeper skin resurfacing." },
  { label: "Suitable concerns", peel: ["Dull and uneven skin tone", "Mild acne and acne marks", "Mild pigmentation (e.g., melasma, sunspots)", "Rough skin texture"], laser: ["Acne scars (e.g., box, rolling scars)", "Enlarged pores", "Fine lines and wrinkles", "Uneven skin texture (e.g., roughness, dullness)"] },
  { label: "Intensity", peel: "Mild to Moderate (depending on the type and strength of peel)", laser: "Moderate to Intensive (depending on laser settings and treatment area)" },
  { label: "Recovery", peel: "Minimal to short downtime (usually a few days)", laser: "Moderate downtime (typically a few days, with visible skin peeling)" },
];

const money = (v) => typeof v === "number" ? `₱${v.toLocaleString("en-PH")}` : v;

function Logo({ light=false, href="#home" }) {
  return <a className={`brand ${light ? "brand-light" : ""}`} href={href} aria-label="JOÓR Beauty Lounge home">
    <span className="brand-mark">♕</span><span className="brand-name">JOÓR</span><span className="brand-sub">BEAUTY LOUNGE</span>
  </a>;
}

function PosterViewer() {
  const dialog = React.useRef(null);
  const stage = React.useRef(null);
  const opener = React.useRef(null);
  const touchStart = React.useRef(null);
  const pinched = React.useRef(false);
  const [poster, setPoster] = useState({ src: "", alt: "" });
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const open = (event) => {
      const link = event.target.closest(".poster-trigger");
      if (!link) return;
      event.preventDefault();
      opener.current = link;
      setPoster({ src: link.href, alt: link.dataset.posterAlt || link.querySelector("img")?.alt || "Salon poster" });
      setZoom(1);
      dialog.current.showModal();
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);

  const close = () => dialog.current?.close();
  const restoreFocus = () => {
    setZoom(1);
    const trigger = opener.current;
    requestAnimationFrame(() => trigger?.focus({ preventScroll: true }));
  };
  const toggleZoom = () => {
    if (pinched.current) {
      pinched.current = false;
      return;
    }
    setZoom(current => current > 1 ? 1 : 2);
    if (stage.current) {
      stage.current.scrollTop = 0;
      stage.current.scrollLeft = 0;
    }
  };
  const touchDistance = (touches) => Math.hypot(touches[0].clientX - touches[1].clientX, touches[0].clientY - touches[1].clientY);
  const startPinch = (event) => {
    if (event.touches.length === 2) {
      touchStart.current = { distance: touchDistance(event.touches), zoom };
      pinched.current = true;
    }
  };
  const updatePinch = (event) => {
    if (event.touches.length === 2 && touchStart.current) {
      event.preventDefault();
      const ratio = touchDistance(event.touches) / touchStart.current.distance;
      setZoom(Math.max(1, Math.min(3, touchStart.current.zoom * ratio)));
    }
  };

  return <dialog className="poster-viewer" ref={dialog} aria-label="Poster viewer" onClose={restoreFocus} onClick={event => { if (!event.target.closest(".poster-viewer-image-button")) close(); }}>
    <div className="poster-viewer-panel">
      <div className="poster-viewer-toolbar">
        <span>Tap poster to {zoom > 1 ? "fit" : "zoom"}</span>
        <button className="poster-viewer-close" type="button" onClick={close} aria-label="Close poster">×</button>
      </div>
      <div className={`poster-viewer-stage ${zoom > 1 ? "is-zoomed" : ""}`} ref={stage} onTouchStart={startPinch} onTouchMove={updatePinch} onTouchEnd={event => { if (event.touches.length < 2) touchStart.current = null; }}>
        <button className="poster-viewer-image-button" type="button" onClick={toggleZoom} aria-label={zoom > 1 ? "Fit poster to screen" : "Zoom poster"} aria-pressed={zoom > 1}>
          <img className="poster-viewer-image" src={poster.src} alt={poster.alt} style={{ "--poster-zoom": zoom }} draggable="false" />
        </button>
      </div>
    </div>
  </dialog>;
}

function App() {
  const isTreatmentsPage = window.location.pathname.endsWith("/treatments.html");
  const [active, setActive] = useState("all");
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [faqOpen, setFaqOpen] = useState(0);
  const filtered = useMemo(() => services.filter(s =>
    (active === "all" || s.category === active) &&
    `${s.name} ${s.desc}`.toLowerCase().includes(search.toLowerCase())
  ), [active, search]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / 9));
  const visible = isTreatmentsPage ? filtered.slice((page - 1) * 9, page * 9) : services.slice(0, 3);
  const goToPage = (next) => {
    setPage(next);
    document.querySelector(".service-tools")?.scrollIntoView({ block: "start" });
  };

  const closeMenu = () => setMobileOpen(false);
  return <div>
    <div className="topline"><a className="topline-phone" href={TEL}><Phone size={14}/>{PHONE}</a><a className="topline-facebook" href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Visit JOÓR Beauty Lounge on Facebook"><Facebook size={16}/></a></div>
    <header className="header">
      <Logo href={isTreatmentsPage ? "/#home" : "#home"} />
      <nav className={mobileOpen ? "nav nav-open" : "nav"}>
        <a href={isTreatmentsPage ? "/#about" : "#about"} onClick={closeMenu}>About</a><a href={isTreatmentsPage ? "#services" : "/treatments.html#services"} onClick={closeMenu}>Treatments</a><a href={isTreatmentsPage ? "/#promos" : "#promos"} onClick={closeMenu}>Promos</a><a href="/announcements.html" onClick={closeMenu}>Announcements</a><a href={isTreatmentsPage ? "/#contact" : "#contact"} onClick={closeMenu}>Find us</a>
        <a className="nav-book" href={TEL}><Phone size={15}/> Call to book</a>
      </nav>
      <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X/> : <Menu/>}</button>
    </header>

    <main className={isTreatmentsPage ? "treatments-page" : "home-page"}>
      <section className="hero" id="home">
        <div className="hero-visual">
          <div className="hero-frame"><img src="/images/welcome_photo.png" alt="Client relaxing during a facial laser treatment" /></div>
          <div className="floating-seal"><span>JOÓR</span><strong>BEAUTY</strong><span>LOUNGE</span></div>
          <div className="hero-caption">JOÓR BEAUTY LOUNGE ILOILO</div>
        </div>
        <div className="hero-content">
          <h1>Facials, skin,<br/><em>laser & body.</em></h1>
          <p className="hero-copy">JOÓR Beauty Lounge Iloilo offers facials, skin, laser, body contouring, vein and tattoo removal services.</p>
          <div className="hero-actions"><a className="button button-gold" href={TEL}><Phone size={16}/> 0981 155 8956</a><a className="text-link" href="#services">View treatments</a></div>
        </div>
        <div className="hero-bottom"><span>FACIALS</span><span className="bottom-line"></span><span>SKIN · LASER · BODY</span></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="intro-grid">
          <img className="about-photo" src="/images/about.png" alt="JOÓR Beauty Lounge sign above a blue salon chair" />
          <div className="about-copy">
            <h2 className="about-heading">Your beauty, your confidence, your glow.</h2>
            <p className="about-description">Facials, skin, laser, body contouring, vein and tattoo removal services.</p>
            <p className="about-placeholder">[PLACEHOLDER: how and when JOÓR started]</p>
            <p className="about-placeholder">[PLACEHOLDER: who does the treatments]</p>
            <p className="about-placeholder">[PLACEHOLDER: what clients can expect on a visit]</p>
            <a className="button button-gold" href="#contact">Contact JOÓR</a>
          </div>
        </div>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="section-heading"><h2>Treatment Menu</h2><p>Services and prices are listed below. A trained practitioner should assess the client before any treatment is chosen.</p></div>
        <div className="service-tools">
          <div className="tabs">{categories.map(c=><button key={c.id} className={active===c.id?"tab active":"tab"} onClick={()=>{setActive(c.id);setPage(1)}}>{c.label}</button>)}</div>
          <label className="searchbox"><Search size={17}/><input value={search} onChange={e=>{setSearch(e.target.value);setPage(1)}} placeholder="Search treatments..." /></label>
        </div>
        <div className="service-count">{isTreatmentsPage ? filtered.length : 3} TREATMENTS <span>·</span> PRICES IN PHP</div>
        <div className="service-grid">
          {visible.map((s,i)=><article className="service-card" key={`${s.name}-${i}`}><h3>{s.name}</h3><p>{s.desc}</p><div className="service-card-bottom"><strong>{money(s.price)}</strong><button type="button" className="inquire-button" data-topic={s.name}>Inquire</button></div></article>)}
        </div>
        {filtered.length===0 && <div className="empty">No treatments match that search. Try another name or category.</div>}
        {!isTreatmentsPage && <a className="button button-dark see-all-treatments" href="/treatments.html">See all treatments</a>}
        {isTreatmentsPage && pageCount>1 && <nav className="pager" aria-label="Treatment pages">
          <button type="button" disabled={page===1} onClick={()=>goToPage(page-1)}>← Previous</button>
          <span aria-live="polite">Page {page} of {pageCount}</span>
          <button type="button" disabled={page===pageCount} onClick={()=>goToPage(page+1)}>Next →</button>
        </nav>}
        <p className="menu-note">Prices and services are subject to change, please confirm before booking.</p>
      </section>

      <section className="promo-section section-pad" id="promos">
        <div className="promo-head"><h2>Promos &amp; Packages</h2><p>Confirm that a promo is still running before booking.</p></div>
        <div className="promo-grid">{promos.map(p=><article className={`promo-card ${p.image ? "" : "promo-card-text-only"}`} key={p.title}>{p.image && <div className="promo-image"><a className="poster-trigger" href={p.image} aria-label={`View ${p.title} poster`}><img src={p.image} alt={p.title}/></a></div>}<div className="promo-info"><div className="promo-tag">{p.tag}</div><h3>{p.title}</h3><p>{p.detail}</p><div className="promo-price">{p.price}</div>{p.status && <small>{p.status}</small>}<a href={FACEBOOK} target="_blank" rel="noreferrer" className="underlined-link">Ask about this offer</a></div></article>)}</div>
      </section>

      <section className="treatment-comparison section-pad" aria-labelledby="treatment-comparison-title">
        <div className="treatment-comparison-inner">
          <h2 id="treatment-comparison-title">Chemical Peel or<br/><span className="comparison-title-line">CO₂ Fractional Laser?</span></h2>
          <div className="comparison-table-wrap">
            <table className="treatment-comparison-table">
              <thead><tr><th scope="col">Treatment</th><th scope="col">Chemical Peel</th><th scope="col">CO₂ Fractional Laser</th></tr></thead>
              <tbody>{comparisonRows.map(row => <tr key={row.label}><th scope="row">{row.label}</th>{[row.peel, row.laser].map((value, i) => <td key={i}>{Array.isArray(value) ? <ul>{value.map(item => <li key={item}>{item}</li>)}</ul> : value}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <div className="comparison-mobile-cards">
            {[["Chemical Peel", "peel"], ["CO₂ Fractional Laser", "laser"]].map(([title, key]) => <article className="comparison-mobile-card" key={key}>
              <h3>{title}</h3>
              <dl>{comparisonRows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{Array.isArray(row[key]) ? <ul>{row[key].map(item => <li key={item}>{item}</li>)}</ul> : row[key]}</dd></div>)}</dl>
            </article>)}
          </div>
          <p className="comparison-caveat">Recovery varies depending on the peel depth, laser settings, and individual skin response.</p>
          <div className="comparison-actions">
            <a className="poster-trigger" href="/images/chemical-peel-vs-co2-comparison.png" data-poster-alt="Chemical Peel and CO₂ Fractional Laser comparison poster" aria-label="View Chemical Peel vs CO₂ poster">View Chemical Peel vs CO₂ poster</a>
            <a className="poster-trigger" href="/images/co2-fractional-laser-benefits.png" data-poster-alt="CO₂ Fractional Laser benefits poster" aria-label="View CO₂ benefits poster">View CO₂ benefits poster</a>
            <button className="button button-dark open-inquiry" type="button" data-topic="Chemical Peel or CO₂ Fractional Laser?">Ask which is right for me</button>
          </div>
        </div>
      </section>

      <section className="faq section-pad">
          <div className="faq-title"><h2>Frequently asked questions</h2></div>
        <div className="faq-list">
          {[
            ["Where can I find JOÓR?","Unit 4, Golden Palm, Thaddeus Village, Brgy. Airport, Mandurriao, Iloilo City."],
            ["How do I book an appointment?","Call 0981 155 8956 or message JOÓR Beauty Lounge Iloilo on Facebook."],
            ["How much do facials cost?","Facials range from ₱499 to ₱2,999 on the current menu."],
            ["Can I pay a down payment for Pico packages?","The listed down payment is ₱2,500 for the 2-session or 5-session face package, and ₱3,000 for the Advance 5 + 1 package. Please confirm current terms with the lounge."],
            ["How do I know which treatment is right for me?","A trained practitioner should assess the client before any treatment is chosen."]
          ].map(([q,a],i)=><div className={`faq-item ${faqOpen===i?"faq-active":""}`} key={q}><button onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>{q}</span><span className="faq-plus">{faqOpen===i?"−":"+"}</span></button>{faqOpen===i&&<p>{a}</p>}</div>)}
        </div>
      </section>

      <section className="visit section-pad" id="contact">
        <div className="visit-card"><div className="visit-copy"><h2>JOÓR Beauty<br/>Lounge Iloilo</h2><div className="visit-actions"><a className="button button-gold" href={TEL}><Phone size={16}/> 0981 155 8956</a><a className="button button-glass" href={FACEBOOK} target="_blank" rel="noreferrer"><Facebook size={16}/> Message us</a></div></div><div className="visit-details"><div className="detail"><MapPin/><div><small>VISIT US</small><strong>Unit 4, Golden Palm<br/>Thaddeus Village, Brgy. Airport<br/>Mandurriao, Iloilo City 5000</strong><a href="https://www.google.com/maps/search/?api=1&query=Unit+4+Golden+Palm+Thaddeus+Village+Brgy+Airport+Mandurriao+Iloilo+City" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={14}/></a></div></div></div></div>
      </section>
    </main>

    <footer className="footer"><div className="footer-main"><Logo light href={isTreatmentsPage ? "/#home" : "#home"}/><div className="footer-links"><a href={isTreatmentsPage ? "/#about" : "#about"}>About</a><a href={isTreatmentsPage ? "#services" : "/treatments.html#services"}>Treatments</a><a href={isTreatmentsPage ? "/#promos" : "#promos"}>Promos</a><a href="/announcements.html">Announcements</a><a href={isTreatmentsPage ? "/#contact" : "#contact"}>Find us</a></div><a className="back-top" href={isTreatmentsPage ? "#services" : "#home"}>BACK TO TOP</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} JOÓR Beauty Lounge Iloilo</span><span>ILOILO CITY, PHILIPPINES</span></div></footer>
    <LeadForm facebook={FACEBOOK}/>
    <PosterViewer />
  </div>;
}

createRoot(document.getElementById("root")).render(<App />);
