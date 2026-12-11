import { ArrowUp } from 'lucide-react'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} {profile.name}. Designed & built with curiosity.</span>
        <a href="#home">BACK TO TOP <ArrowUp size={14} /></a>
      </div>
    </footer>
  )
}
