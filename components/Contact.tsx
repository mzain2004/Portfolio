import { content } from "@/config/content";
import { siteConfig } from "@/config/site";

export default function Contact() {
  const { headline, subline } = content.contact;
  return (
    <footer id="contact" className="contact">
      <div className="wrap">
        <h2>{headline}</h2>
        <p className="lead">{subline}</p>
        <a className="email" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <ul>
          {siteConfig.socials.map((social) => (
            <li key={social.name}><a href={social.href} target="_blank" rel="noopener noreferrer">{social.name}</a></li>
          ))}
          {siteConfig.resumeUrl && <li><a href={siteConfig.resumeUrl}>Résumé</a></li>}
        </ul>
      </div>
    </footer>
  );
}
