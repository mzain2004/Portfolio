import Image from "next/image";
import { content } from "@/config/content";
import { siteConfig } from "@/config/site";

export default function PhishSlayer() {
  const { title, description, steps, stack } = content.phishSlayer;
  return (
    <section id="phishslayer" className="flagship">
      <div className="wrap">
        <div className="flagship-intro">
          <Image src="/images/phishslayer-logo.png" alt="" width={84} height={84} />
          <h2>{title}</h2>
          <p className="lead">{description}</p>
          <a className="button" href={siteConfig.phishSlayerUrl} target="_blank" rel="noopener noreferrer">Visit phishslayer.tech</a>
        </div>
        <div>
          <h3>What happens to an alert</h3>
          <ol className="steps">
            {steps.map((step) => (
              <li key={step.name}>
                <strong>{step.name}</strong>
                <p>{step.detail}</p>
              </li>
            ))}
          </ol>
          <p>Built with {stack.join(", ")}.</p>
        </div>
      </div>
    </section>
  );
}
