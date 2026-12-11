import { ArrowUpRight, Github } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { projects } from '../data'

export default function Projects() {
  return (
    <section className="section container" id="projects">
      <SectionHeading eyebrow="03 / SELECTED WORK" title={<>Things I’ve <span>built & explored.</span></>} description="A few projects that reflect what I’ve been learning and the problems I enjoy working on." />
      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card reveal" key={project.number}>
            <div className="project-index">{project.number}</div>
            <div className="project-main">
              <span className="project-type">{project.type}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
            </div>
            <div className="project-links">
              <a href={project.github} target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.name}`}><Github size={19} /></a>
              {project.demo && <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Live demo for ${project.name}`}><ArrowUpRight size={19} /></a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
