import { Award, GraduationCap } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { education, certifications } from '../data'

export default function Journey() {
  return (
    <section className="section section-tinted" id="journey">
      <div className="container">
        <SectionHeading eyebrow="04 / THE JOURNEY SO FAR" title={<>Learning, growing, <span>moving forward.</span></>} />
        <div className="journey-grid">
          <div className="journey-column reveal">
            <h3><GraduationCap size={20} /> Education</h3>
            {education.map((item) => (
              <article className="timeline-item" key={item.title}>
                <span className="timeline-period">{item.period}</span>
                <h4>{item.title}</h4>
                <p>{item.place}</p>
                <small>{item.detail}</small>
              </article>
            ))}
          </div>
          <div className="journey-column reveal">
            <h3><Award size={20} /> Certifications & achievements</h3>
            {certifications.map((item) => (
              <article className="timeline-item" key={item.title}>
                <span className="timeline-period">{item.issuer}</span>
                <h4>{item.title}</h4>
                <p>{item.detail}</p>
              </article>
            ))}
            <article className="timeline-item">
              <span className="timeline-period">Beyond academics</span>
              <h4>Creative & community involvement</h4>
              <p>Design and documentation volunteering with college activities.</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
