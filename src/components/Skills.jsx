import { Code2 } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { skills } from '../data'

export default function Skills() {
  return (
    <section className="section section-tinted" id="skills">
      <div className="container">
        <SectionHeading eyebrow="02 / MY TOOLKIT" title={<>Tools I use to <span>make things happen.</span></>} description="A growing toolkit built through coursework, practice, and hands-on projects." />
        <div className="skills-grid">
          {skills.map((category, index) => (
            <article className="skill-card reveal" key={category.group}>
              <div className="skill-card-top"><Code2 size={19} /><span>0{index + 1}</span></div>
              <h3>{category.group}</h3>
              <div className="skill-tags">
                {category.items.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
        <p className="skills-note reveal">Always learning. Always adding another tool to the toolbox.</p>
      </div>
    </section>
  )
}
