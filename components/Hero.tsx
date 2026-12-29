import { content } from "@/config/content";
import Tiles from "./Tiles";

const LINKS = [
  { href: "#phishslayer", name: "PhishSlayer" },
  { href: "#work", name: "Work" },
  { href: "#experience", name: "Experience" },
  { href: "#contact", name: "Contact" },
];

export default function Hero() {
  const { name, statement, role } = content.hero;
  return (
    <header className="hero">
      <a className="skip" href="#main">Skip to the content</a>
      <div className="hero-text">
        <nav aria-label="Main">
          {LINKS.map((link) => <a key={link.href} href={link.href}>{link.name}</a>)}
        </nav>
        <h1>{name}</h1>
        <p className="statement">{statement}</p>
        <p>{role}</p>
      </div>
      <Tiles />
    </header>
  );
}
