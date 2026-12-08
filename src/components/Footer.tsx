import { ArrowUpRight } from 'lucide-react'
import { useApp } from '../app-context'
import { Brand } from './ui'

export function Footer() {
  const { navigate } = useApp()
  const go = (path: string) => navigate(path)

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand light />
            <p>
              Find your sound with verified mentors. Soulful lessons online or in person, at your
              own pace and on your own terms.
            </p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <button className="footer-link" onClick={() => go('/coaches')}>
              Find a coach
            </button>
            <button className="footer-link" onClick={() => go('/workshops')}>
              Workshops
            </button>
            <button className="footer-link" onClick={() => go('/bookings')}>
              My bookings
            </button>
          </div>
          <div className="footer-col">
            <h4>For coaches</h4>
            <button className="footer-link" onClick={() => go('/onboard')}>
              List yourself
            </button>
            <button className="footer-link" onClick={() => go('/signin')}>
              Coach sign in
            </button>
            <button className="footer-link" onClick={() => go('/#how')}>
              How it works
            </button>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <button className="footer-link" onClick={() => go('/')}>
              About
            </button>
            <button className="footer-link" onClick={() => go('/')}>
              Terms
            </button>
            <button className="footer-link" onClick={() => go('/')}>
              Privacy
            </button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Soulgeet. Made for people who love music.</span>
          <span>
            Built with care
            <ArrowUpRight size={13} style={{ verticalAlign: '-2px', marginLeft: 4 }} />
          </span>
        </div>
      </div>
    </footer>
  )
}
