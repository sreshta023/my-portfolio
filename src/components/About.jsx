import { Code2, Lightbulb, Rocket } from 'lucide-react'
import SectionHeading from './SectionHeading'

const traits = [
  { icon: Code2, title: 'Build with purpose', text: 'I enjoy turning practical problems into useful, approachable digital experiences.' },
  { icon: Lightbulb, title: 'Stay curious', text: 'I like exploring how software works, from frontend interactions to systems concepts.' },
  { icon: Rocket, title: 'Keep improving', text: 'Every project is a chance to learn a new tool, strengthen fundamentals, and ship something better.' },
]

export default function About() {
  return (
    <section className="section container" id="about">
      <SectionHeading eyebrow="01 / A LITTLE ABOUT ME" title={<>Curious by nature.<br /><span>Developer by choice.</span></>} />
      <div className="about-layout">
        <div className="about-copy reveal">
          <p className="large-copy">I’m a Computer Science student at <strong>CBIT, Hyderabad</strong>, interested in building software that is both useful and thoughtfully designed.</p>
          <p>My learning journey spans programming fundamentals, web development, databases, and exploring AI-powered applications. I enjoy understanding a problem first, then building a solution one step at a time.</p>
          <a className="text-link" href="#contact">A little more about working together <span>↗</span></a>
        </div>
        <div className="trait-grid">
          {traits.map(({ icon: Icon, title, text }, index) => (
            <article className="trait-card reveal" key={title}>
              <div className="trait-number">0{index + 1}</div>
              <Icon size={21} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
