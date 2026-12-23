import React, { useState } from "react";
import { Facebook, Menu, Phone, X } from "lucide-react";
import { announcements } from "./announcements.js";
import "./styles.css";

export default function Announcements() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return <div className="announcements-page">
    <div className="topline"><a className="topline-phone" href="tel:+639811558956"><Phone size={14}/>0981 155 8956</a><a className="topline-facebook" href="https://www.facebook.com/profile.php?id=61594534281716" target="_blank" rel="noreferrer" aria-label="Visit JOÓR Beauty Lounge on Facebook"><Facebook size={16}/></a></div>
    <header className="header announcements-header">
      <a className="brand" href="/#home" aria-label="JOÓR Beauty Lounge home"><span className="brand-mark">♕</span><span className="brand-name">JOÓR</span><span className="brand-sub">BEAUTY LOUNGE</span></a>
      <nav className={mobileOpen ? "nav nav-open" : "nav"}><a href="/#about" onClick={() => setMobileOpen(false)}>About</a><a href="/treatments.html#services" onClick={() => setMobileOpen(false)}>Treatments</a><a href="/#promos" onClick={() => setMobileOpen(false)}>Promos</a><a href="/announcements.html" onClick={() => setMobileOpen(false)}>Announcements</a><a href="/#contact" onClick={() => setMobileOpen(false)}>Find us</a><a className="nav-book" href="tel:+639811558956"><Phone size={15}/> Call to book</a></nav>
      <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen ? <X/> : <Menu/>}</button>
    </header>
    <main className="announcements-main">
      <h1>Announcements</h1>
      <p className="announcements-intro">Updates from JOÓR Beauty Lounge Iloilo.</p>
      {announcements.length ? <div className="announcements-list">
        {announcements.map((item) => <article className="announcement" key={item.title}>
          <div className="announcement-copy"><h2>{item.title}</h2><p>{item.detail}</p></div>
          {item.image && <img src={item.image} alt={item.alt} />}
        </article>)}
      </div> : <p className="announcements-empty">There are no current announcements.</p>}
    </main>
    <footer className="footer"><div className="footer-main"><a className="brand brand-light" href="/#home"><span className="brand-mark">♕</span><span className="brand-name">JOÓR</span><span className="brand-sub">BEAUTY LOUNGE</span></a><div className="footer-links"><a href="/#about">About</a><a href="/treatments.html#services">Treatments</a><a href="/#promos">Promos</a><a href="/announcements.html">Announcements</a><a href="/#contact">Find us</a></div><a className="back-top" href="/#home">BACK TO TOP</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} JOÓR Beauty Lounge Iloilo</span><span>ILOILO CITY, PHILIPPINES</span></div></footer>
  </div>;
}
