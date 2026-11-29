import { useState } from "react";
import { profileData } from "../data/portfolioData.js";
import "../styles/services-contact.css";

export default function ContactSection({ standalone = false }) {
  const [status, setStatus] = useState("");
  const Heading = standalone ? "h1" : "h2";

  async function copyEmail() {
    setStatus("");
    try {
      await navigator.clipboard.writeText(profileData.email);
      setStatus("Email address copied.");
    } catch {
      setStatus("Copy unavailable. You can select and copy the address.");
    }
  }

  return (
    <section id="contact" className={standalone ? "contact-section" : "contact-section contact-section--dark"}
      aria-labelledby="contact-title" tabIndex={-1}>
      <div className={standalone ? "page" : "home-wrap"}>
        <Heading id="contact-title">Get in touch</Heading>
        <p className="contact-section__intro">
          Email me about an engineering role or freelance project. For project enquiries, include what you need built and any timeline or technical constraints.
        </p>
        <div className="contact-section__email-row">
          <a className="contact-section__email" href={`mailto:${profileData.email}`}>{profileData.email}</a>
          <button className="contact-section__copy" type="button" onClick={copyEmail}>Copy email</button>
        </div>
        <p className="contact-section__status" role="status">{status}</p>
        <ul className="contact-section__links" aria-label="Profiles">
          <li><a href={profileData.linkedin}>LinkedIn</a></li>
          <li><a href={profileData.github}>GitHub</a></li>
        </ul>
      </div>
    </section>
  );
}
