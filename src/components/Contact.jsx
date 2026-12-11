import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { profile } from '../data'

export default function Contact() {
  return (
    <section className="section container contact-section" id="contact">
      <SectionHeading eyebrow="05 / SAY HELLO" title={<>Have an idea? <span>Let’s talk.</span></>} description="I’m always happy to connect, learn about interesting work, and explore opportunities to collaborate." />
      <div className="contact-panel reveal">
        <div>
          <span className="eyebrow">GET IN TOUCH</span>
          <h3>Let’s make<br /><span>something meaningful.</span></h3>
        </div>
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={19} /></a>
      </div>
      <div className="contact-socials reveal">
        <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
        <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
      </div>
    </section>
  )
}
