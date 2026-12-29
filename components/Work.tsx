import { content, type Project, type ProjectStatus } from "@/config/content";

const STATUS: Partial<Record<ProjectStatus, string>> = {
  live: "Live",
  "in-progress": "In progress",
  finalist: "Finalist",
};

function ProjectItem({ project }: { project: Project }) {
  const { title, description, stack, href, status, impact } = project;
  return (
    <li>
      <h3>{href ? <a href={href} target="_blank" rel="noopener noreferrer">{title}</a> : title}</h3>
      <div>
        <p>{description}</p>
        {status !== "archive" && impact && <p><strong>{impact}</strong></p>}
        <p className="stack">{stack.join(", ")}</p>
      </div>
      <p className={`status ${status}`}>{STATUS[status]}</p>
    </li>
  );
}

export default function Work() {
  const { security, early } = content.projects;
  return (
    <section id="work" className="wrap">
      <h2>Other work</h2>
      <ul className="projects">
        {security.map((project) => <ProjectItem key={project.title} project={project} />)}
      </ul>
      <h3 className="early">Where I started</h3>
      <ul className="projects">
        {early.map((project) => <ProjectItem key={project.title} project={project} />)}
      </ul>
    </section>
  );
}
