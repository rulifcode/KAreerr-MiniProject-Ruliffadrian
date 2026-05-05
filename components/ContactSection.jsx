import { contactLinks } from "@/data/contact";
import SocialIcon from "@/components/SocialIcon";

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <p className="micro-label">Contact</p>
      <h2 id="contact-title">Let&apos;s build something together.</h2>
      <div className="contact-links">
        {contactLinks.map((link) => (
          <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
            <SocialIcon name={link.icon} />
            {link.label}
          </a>
        ))}
      </div>
      <p className="contact-note">
        Task <strong>Madqis Academy</strong> untuk menampilkan karya, eksplorasi teknologi, dan identitas
        visual portfolio.
      </p>
    </section>
  );
}
