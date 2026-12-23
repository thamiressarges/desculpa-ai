import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Menu, LogOut, Users, ClipboardList, MessageCircle } from 'lucide-react'
import { clsx } from 'clsx'
import { Button } from './Button'
import { useMockAuth } from '../contexts/MockAuthContext'

const visitorLinks = [
  { to: '/', label: 'Home', icon: null },
  { to: '/login', label: 'Login', icon: null },
  { to: '/registro', label: 'Cadastro', icon: null },
] as const

const authenticatedLinks = [
  { to: '/gerador', label: 'Gerador de Desculpas', icon: ClipboardList },
  { to: '/minhas-desculpas', label: 'Minhas Desculpas', icon: Users },
] as const

export function Navbar() {
  const { user, isAuthenticated, signOut } = useMockAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const links = isAuthenticated ? authenticatedLinks : visitorLinks

  const isActive = (to: string) => location.pathname === to

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-background border-b border-border shadow-xs">
      <div className="flex items-center justify-between px-5 h-14 md:h-16">
        <Link
          to="/"
          className="flex items-center gap-2"
          onClick={() => setIsMenuOpen(false)}
        >
          <div className="bg-primary text-white rounded-md p-[6px] flex items-center justify-center">
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-text-primary">DesculpaAI</span>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          {links.map((link) => {
            const Icon = link.icon
            const active = isActive(link.to)
            return (
              <Link
                key={link.to}
                to={link.to}
                className={clsx(
                  'flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-md transition-colors',
                  active
                    ? 'text-primary bg-background-secondary/50'
                    : 'text-text-secondary hover:text-primary',
                )}
                onClick={() => setIsMenuOpen(false)}
              >
                {Icon && <Icon className="w-5 h-5" aria-hidden="true" />}
                {link.label}
              </Link>
            )
          })}
          {isAuthenticated && (
            <div className="flex items-center gap-2 ml-2 pl-2 border-l border-border">
              <span className="text-text-secondary text-sm hidden sm:block">
                {user?.email}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  signOut()
                  setIsMenuOpen(false)
                }}
                className="hidden sm:block"
              >
                <LogOut className="w-5 h-5" aria-hidden="true" />
                Sair
              </Button>
            </div>
          )}
          {!isAuthenticated && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  navigate('/login')
                  setIsMenuOpen(false)
                }}
                className="ml-2"
              >
                Entrar
              </Button>
          )}
        </div>

        <button
          className="md:hidden p-2 text-text-secondary hover:text-primary rounded-md"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Abrir menu"
          aria-expanded={isMenuOpen}
        >
          <Menu className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {isMenuOpen && (
        <div
          className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-md"
          role="menu"
        >
          <div className="px-4 py-3 space-y-1">
            {links.map((link) => {
              const Icon = link.icon
              const active = isActive(link.to)
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={clsx(
                    'flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors block',
                    active
                      ? 'text-primary bg-background-secondary/50'
                      : 'text-text-secondary hover:text-primary',
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {Icon && <Icon className="w-5 h-5" aria-hidden="true" />}
                  {link.label}
                </Link>
              )
            })}
            {isAuthenticated ? (
              <div className="pt-2 border-t border-border">
                <span className="text-text-muted text-[12px] block px-3 py-1 mb-2">
                  {user?.email}
                </span>
                <Button
                  variant="danger"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    signOut()
                    setIsMenuOpen(false)
                  }}
                >
                  <LogOut className="w-5 h-5 mr-2" aria-hidden="true" />
                  Sair
                </Button>
              </div>
            ) : (
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  navigate('/login')
                  setIsMenuOpen(false)
                }}
                className="w-full"
              >
                Entrar
              </Button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
