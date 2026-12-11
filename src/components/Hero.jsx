
import { ArrowDown, ArrowUpRight, Github, Linkedin, Sparkles } from 'lucide-react'
import { profile } from '../data'

export default function Hero() {
  return (
    <section className="hero container" id="home">
      <div className="hero-copy">
        <div className="availability reveal">
          <span className="availability-dot" />
          OPEN TO LEARNING & OPPORTUNITIES
        </div>

        <p className="hero-kicker reveal">
          <Sparkles size={15} /> HELLO, WORLD! I'M {profile.name.toUpperCase()}
        </p>

        <h1 className="hero-title reveal">
          {profile.headline}<br />
          <span>{profile.accent}</span>
        </h1>

        <p className="hero-description reveal">{profile.intro}</p>

        <div className="hero-actions reveal">
          <a className="button button-primary" href="#projects">
            Explore my work <ArrowUpRight size={17} />
          </a>
          <a className="button button-ghost" href="#contact">
            Let’s connect
          </a>
        </div>

        <div className="hero-socials reveal">
          <a href={profile.github} target="_blank" rel="noreferrer">
            <Github size={17} /> GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={17} /> LinkedIn
          </a>
          <span className="social-divider" />
          <span>{profile.location}</span>
        </div>
      </div>

      {/* Profile Photo */}
      <div className="hero-visual reveal">
        <div className="hero-photo-glow" />

        <div className="hero-photo-frame">
          <img
            src="/images/profile.jpg"
            alt="My Profile Photo"
            className="hero-photo"
          />
        </div>

        <div className="floating-chip chip-top">
          <span className="chip-spark">✳</span>
          Creative problem solver
        </div>

        <div className="floating-chip chip-bottom">
          <span className="chip-pulse" />
          Currently building
        </div>

        <div className="visual-caption">
          A LITTLE BIT OF LOGIC <span>+</span> A LOT OF CURIOSITY
        </div>
      </div>

      <a href="#about" className="scroll-cue">
        <ArrowDown size={15} /> SCROLL TO EXPLORE
      </a>
    </section>
  )
}
