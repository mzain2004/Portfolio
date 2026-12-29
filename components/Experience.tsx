import { content } from "@/config/content";

export default function Experience() {
  const { about, experience, education, certifications, skills } = content;
  return (
    <section id="experience" className="wrap">
      <h2>About me</h2>
      <div className="about">
        {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
      </div>
      <div className="career">
        <div>
          <h3>Experience</h3>
          <ul>
            {experience.map((job) => (
              <li key={job.title}>
                <h4>{job.title}, {job.organization}</h4>
                <p className="when">{job.period}</p>
                <ul className="bullets">
                  {job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Education</h3>
          <ul>
            {education.map((item) => (
              <li key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.school}</p>
                <p className="when">{item.date}</p>
              </li>
            ))}
          </ul>
          <h3>Certificates</h3>
          <ul>
            {certifications.map((item) => (
              <li key={item.name}>
                <h4>{item.name}</h4>
                <p className="when">
                  {item.issuer}, {item.issued}{"expires" in item && ` to ${item.expires}`}
                </p>
                {"verifyUrl" in item && <a href={item.verifyUrl} target="_blank" rel="noopener noreferrer">Check this certificate</a>}
              </li>
            ))}
          </ul>
          <h3>Skills</h3>
          <dl>
            <dt>Building</dt><dd>{skills.core.join(", ")}</dd>
            <dt>Security and cloud</dt><dd>{skills.cyberCloud.join(", ")}</dd>
            <dt>Systems</dt><dd>{skills.systems.join(", ")}</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
