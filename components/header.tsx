'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { User, Menu, X, Search, ShoppingCart, ChevronDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import type { User as SupabaseUser } from '@supabase/supabase-js'

export function Header() {
  const [user, setUser] = useState<SupabaseUser | null>(null)
  const [loading, setLoading] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [cartCount, setCartCount] = useState(0)
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user)
      setLoading(false)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [supabase])

  // Close search on ESC key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && searchOpen) {
        setSearchOpen(false)
        setSearchQuery('')
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [searchOpen])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      // Navigate to search results page or filter products
      console.log('Searching for:', searchQuery)
      // TODO: Implement search functionality
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  return (
    <header className="border-b-2 border-border bg-gradient-to-r from-primary to-primary-hover sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center flex-shrink-0">
            <span className="text-2xl font-black text-white tracking-tight uppercase">
              ⚽ FUTBOX
            </span>
          </Link>

          {/* Desktop Navigation - E-commerce Style */}
          <div className="hidden lg:flex items-center flex-1 justify-center overflow-hidden">
            <div className="flex items-center gap-1 w-full justify-center transition-all duration-300 ease-in-out">
              {/* Navigation Menu Items - Shrink when search is open */}
              <nav className={`flex items-center gap-1 transition-all duration-300 ease-in-out ${
                searchOpen ? 'opacity-0 w-0 pointer-events-none' : 'opacity-100 w-auto'
              }`}>
                {/* Box Misterioso with Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button className="flex items-center gap-1 px-4 py-2 text-white/90 hover:text-white font-bold text-sm uppercase tracking-wider transition-colors whitespace-nowrap">
                    Box Misterioso
                    <ChevronDown className={`h-4 w-4 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Menu */}
                  {dropdownOpen && (
                    <div className="absolute top-full left-0 mt-1 bg-white rounded-[var(--radius-md)] shadow-lg border-2 border-border min-w-[200px] overflow-hidden z-50">
                      <Link
                        href="/boxes/individual"
                        className="block px-4 py-3 text-sm font-semibold text-foreground hover:bg-primary hover:text-white transition-colors"
                      >
                        Individual
                      </Link>
                      <Link
                        href="/boxes/amigos"
                        className="block px-4 py-3 text-sm font-semibold text-foreground hover:bg-primary hover:text-white transition-colors"
                      >
                        Com Amigos
                      </Link>
                    </div>
                  )}
                </div>

                {/* Other Navigation Items */}
                <Link
                  href="/time"
                  className="px-4 py-2 text-white/90 hover:text-white font-bold text-sm uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  Time
                </Link>
                <Link
                  href="/selecao"
                  className="px-4 py-2 text-white/90 hover:text-white font-bold text-sm uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  Seleção
                </Link>
                <Link
                  href="/jogador"
                  className="px-4 py-2 text-white/90 hover:text-white font-bold text-sm uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  Jogador
                </Link>
                <Link
                  href="/feminina"
                  className="px-4 py-2 text-white/90 hover:text-white font-bold text-sm uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  Feminina
                </Link>
                <Link
                  href="/retro"
                  className="px-4 py-2 text-white/90 hover:text-white font-bold text-sm uppercase tracking-wider transition-colors whitespace-nowrap"
                >
                  Retrô
                </Link>
              </nav>

              {/* Search Bar - Expands when search is open */}
              <div className={`search-container transition-all duration-300 ease-in-out ${
                searchOpen ? 'opacity-100 w-full max-w-3xl' : 'opacity-0 w-0 pointer-events-none'
              }`}>
                <form onSubmit={handleSearch} className="flex gap-2 w-full">
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar camisas, times, seleções..."
                      className="w-full px-4 py-2 rounded-[var(--radius-lg)] bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      autoFocus
                    />
                  </div>
                  <Button
                    type="submit"
                    size="sm"
                    className="bg-secondary hover:bg-secondary-hover whitespace-nowrap"
                  >
                    Buscar
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSearchOpen(false)
                      setSearchQuery('')
                    }}
                    className="border-white/40 text-white hover:bg-white hover:text-primary whitespace-nowrap"
                  >
                    Cancelar
                  </Button>
                </form>
              </div>
            </div>
          </div>

          {/* Desktop Actions - E-commerce Icons */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            {/* Search Button */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="search-button p-2 text-white/90 hover:text-white transition-colors relative"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Cart Button */}
            <Link href="/checkout" className="p-2 text-white/90 hover:text-white transition-colors relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User Account */}
            {!loading && (
              <>
                {user ? (
                  <>
                    <Link href="/dashboard">
                      <Button variant="ghost" size="sm" className="gap-2 text-white hover:text-white hover:bg-white/20">
                        <User className="h-4 w-4" />
                        Conta
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleSignOut}
                      className="border-white/40 text-white hover:bg-white hover:text-primary"
                    >
                      Sair
                    </Button>
                  </>
                ) : (
                  <Link href="/?login=true">
                    <Button
                      size="sm"
                      className="bg-white text-primary hover:bg-white/90 font-bold shadow-lg border-0"
                    >
                      Entrar
                    </Button>
                  </Link>
                )}
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t-2 border-white/20 py-4 space-y-1 bg-gradient-to-r from-primary to-primary-hover">
            {/* Box Misterioso Section */}
            <div className="px-4 py-2">
              <div className="text-xs font-bold text-white/60 uppercase tracking-wider mb-2">
                Box Misterioso
              </div>
              <Link
                href="/boxes/individual"
                className="block pl-4 py-2 text-sm font-semibold text-white hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Individual
              </Link>
              <Link
                href="/boxes/amigos"
                className="block pl-4 py-2 text-sm font-semibold text-white hover:text-accent transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Com Amigos
              </Link>
            </div>

            {/* Other Navigation */}
            <Link
              href="/time"
              className="block px-4 py-2 text-sm font-bold text-white hover:text-accent transition-colors uppercase tracking-wider"
              onClick={() => setMobileMenuOpen(false)}
            >
              Time
            </Link>
            <Link
              href="/selecao"
              className="block px-4 py-2 text-sm font-bold text-white hover:text-accent transition-colors uppercase tracking-wider"
              onClick={() => setMobileMenuOpen(false)}
            >
              Seleção
            </Link>
            <Link
              href="/jogador"
              className="block px-4 py-2 text-sm font-bold text-white hover:text-accent transition-colors uppercase tracking-wider"
              onClick={() => setMobileMenuOpen(false)}
            >
              Jogador
            </Link>
            <Link
              href="/feminina"
              className="block px-4 py-2 text-sm font-bold text-white hover:text-accent transition-colors uppercase tracking-wider"
              onClick={() => setMobileMenuOpen(false)}
            >
              Feminina
            </Link>
            <Link
              href="/retro"
              className="block px-4 py-2 text-sm font-bold text-white hover:text-accent transition-colors uppercase tracking-wider"
              onClick={() => setMobileMenuOpen(false)}
            >
              Retrô
            </Link>

            {/* User Actions */}
            {!loading && (
              <div className="px-4 pt-3 border-t-2 border-white/20 space-y-2 mt-4">
                {user ? (
                  <>
                    <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-white hover:text-white hover:bg-white/20">
                        <User className="h-4 w-4" />
                        Minha Conta
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        handleSignOut()
                        setMobileMenuOpen(false)
                      }}
                      className="w-full border-white/40 text-white hover:bg-white hover:text-primary"
                    >
                      Sair
                    </Button>
                  </>
                ) : (
                  <Link href="/?login=true" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="ghost" size="sm" className="w-full text-white hover:text-white hover:bg-white/20">
                      Entrar
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
