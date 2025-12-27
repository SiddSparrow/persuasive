'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Zap, Shield, TrendingUp } from 'lucide-react'

export default function NavbarPersuasive() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Como Funciona', href: '#processo' },
    { label: 'Benefícios', href: '#beneficios' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Preços', href: '#oferta' },
  ]

  return (
    <>
      {/* Top Bar com Social Proof */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2 text-center text-sm font-medium">
        <div className="container mx-auto px-6 flex items-center justify-center gap-2 flex-wrap">
          <Zap className="w-4 h-4" fill="currentColor" />
          <span>🔥 <strong>5.287 empresas</strong> já estão gerando leads no piloto automático</span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white shadow-lg py-3'
            : 'bg-white/95 backdrop-blur-md py-4'
        }`}
      >
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between">
            
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <TrendingUp className="w-6 h-6 text-white" strokeWidth={3} />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-gray-900 leading-none">
                  LeadGen Pro
                </span>
                <span className="text-xs text-gray-500 font-medium">
                  Sistema de Leads 3.0
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-gray-700 hover:text-blue-600 font-medium transition-colors relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
                </Link>
              ))}
            </div>

            {/* CTA Button Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Trust Badge */}
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Shield className="w-4 h-4 text-green-600" />
                <span className="font-medium">Garantia 30 dias</span>
              </div>

              {/* CTA */}
              <Link
                href="#oferta"
                className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-full hover:shadow-xl transition-all hover:scale-105 animate-pulse"
              >
                Começar Agora →
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-gray-900 p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t">
              <div className="container mx-auto px-6 py-6">
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="text-gray-700 hover:text-blue-600 font-medium py-2 border-b border-gray-100 transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                  
                  {/* Mobile CTA */}
                  <Link
                    href="#oferta"
                    onClick={() => setIsMenuOpen(false)}
                    className="mt-4 px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-full text-center hover:shadow-xl transition-all"
                  >
                    Começar Agora →
                  </Link>

                  {/* Trust Line */}
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-600 pt-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span>Garantia de 30 dias</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  )
}