import { profile } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="footer">
      <span className="label">
        © {new Date().getFullYear()} {profile.name}
      </span>
      <a className="label footer-top" href="#top">
        Back to top ↑
      </a>
    </footer>
  )
}
