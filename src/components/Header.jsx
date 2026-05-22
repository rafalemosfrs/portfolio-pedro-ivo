import { useState, useEffect } from 'react'

const NAV_LINKS = [
  { label: 'Início', href: '#hero' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Certificados', href: '#certificados' },
  { label: 'Contato', href: '#contato' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNav = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled
          ? 'rgba(5,5,5,0.85)'
          : 'rgba(5,5,5,0.3)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(220,38,38,0.12)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
<a
          href="#hero"
          onClick={(e) => handleNav(e, '#hero')}
          className="flex items-center gap-2 group"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
            style={{ background: 'linear-gradient(135deg, #dc2626, #7f1d1d)' }}
          >
            PI
          </div>
          <span className="font-bold text-lg text-white tracking-tight">
            Pedro<span className="text-red-500"> Ivo</span>
          </span>
        </a>
<nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="text-sm text-slate-400 hover:text-white transition-colors duration-200 font-medium relative group"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-red-500 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>
<a
          href="#contato"
          onClick={(e) => handleNav(e, '#contato')}
          className="hidden md:inline-flex btn-primary text-sm py-2.5 px-5"
        >
          Entrar em contato
        </a>
<button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Menu"
        >
          <span
            className="block w-6 h-0.5 bg-white transition-all duration-300"
            style={menuOpen ? { transform: 'translateY(8px) rotate(45deg)' } : {}}
          />
          <span
            className="block w-6 h-0.5 bg-white transition-all duration-300"
            style={menuOpen ? { opacity: 0 } : {}}
          />
          <span
            className="block w-6 h-0.5 bg-white transition-all duration-300"
            style={menuOpen ? { transform: 'translateY(-8px) rotate(-45deg)' } : {}}
          />
        </button>
      </div>
{menuOpen && (
        <div
          className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4"
          style={{ borderTop: '1px solid rgba(220,38,38,0.1)' }}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link.href)}
              className="text-slate-300 hover:text-white font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={(e) => handleNav(e, '#contato')}
            className="btn-primary text-sm text-center"
          >
            Entrar em contato
          </a>
        </div>
      )}
    </header>
  )
}
