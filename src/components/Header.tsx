import { LayoutGrid, LogOut, Menu, Search, X } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '../app-context'
import { useScrollFlag } from '../router'
import { cn } from '../utils'
import { Avatar, Brand } from './ui'

const links = [
  { label: 'Find a coach', path: '/coaches' },
  { label: 'Workshops', path: '/workshops' },
  { label: 'How it works', path: '/#how' },
]

export function Header({ current }: { current: string }) {
  const { user, signOut, navigate } = useApp()
  const [menuOpen, setMenuOpen] = useState(false)
  const scrolled = useScrollFlag()

  const go = (path: string) => {
    setMenuOpen(false)
    if (path === '/#how') {
      if (window.location.hash.replace(/^#/, '') === '/') {
        document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })
      } else {
        navigate('/')
        window.setTimeout(() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' }), 120)
      }
      return
    }
    navigate(path)
  }

  return (
    <header className={cn('site-header', scrolled && 'is-scrolled', menuOpen && 'is-open')}>
      <div className="container">
        <div className="header-inner">
          <button
            className="brand-button"
            onClick={() => go('/')}
            aria-label="Soulgeet home"
            style={{ border: 0, background: 'none', padding: 0 }}
          >
            <Brand />
          </button>

          <nav className="nav-links" aria-label="Main navigation">
            {links.map((link) => (
              <button
                key={link.path}
                className={cn('nav-link', current === link.path && 'is-active')}
                onClick={() => go(link.path)}
                style={{ border: 0, background: 'none', padding: 0 }}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="btn btn-ghost"
              onClick={() => go('/coaches?focus=1')}
              title="Search coaches (Ctrl + K)"
            >
              <Search size={16} />
              Search
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => go('/onboard')}>
              <LayoutGrid size={15} />
              List yourself
            </button>
            {user ? (
              <div className="user-chip">
                <Avatar initials={user.name.slice(0, 2).toUpperCase()} accent="#6d3fc0" size="sm" />
                <button onClick={signOut} title="Sign out" aria-label="Sign out">
                  <LogOut size={15} />
                </button>
              </div>
            ) : (
              <button className="btn btn-ghost btn-sm" onClick={() => go('/signin')}>
                Sign in
              </button>
            )}
            <button
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map((link) => (
            <a
              key={link.path}
              href={link.path === '/#how' ? '#/' : `#${link.path}`}
              onClick={(event) => {
                event.preventDefault()
                go(link.path)
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#/onboard"
            onClick={(event) => {
              event.preventDefault()
              go('/onboard')
            }}
          >
            List yourself
          </a>
          <a
            href="#/signin"
            onClick={(event) => {
              event.preventDefault()
              go('/signin')
            }}
          >
            {user ? `Signed in as ${user.name} — sign out` : 'Sign in'}
          </a>
        </nav>
      </div>
    </header>
  )
}
