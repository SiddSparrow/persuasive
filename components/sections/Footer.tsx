'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Facebook, Instagram, Linkedin, Mail, Phone, Shield, Clock, Users, TrendingUp } from 'lucide-react'

export default function FooterPersuasive() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { label: 'Como Funciona', href: '#processo' },
    { label: 'Benefícios', href: '#beneficios' },
    { label: 'Depoimentos', href: '#depoimentos' },
    { label: 'Preços', href: '#oferta' },
    { label: 'FAQ', href: '#faq' },
  ]

  const legalLinks = [
    { label: 'Política de Privacidade', href: '#privacidade' },
    { label: 'Termos de Uso', href: '#termos' },
    { label: 'Política de Reembolso', href: '#reembolso' },
  ]

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', name: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', name: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com', name: 'LinkedIn' },
  ]

  const trustBadges = [
    { icon: Shield, text: 'Pagamento Seguro' },
    { icon: Clock, text: 'Acesso Imediato' },
    { icon: Users, text: '5.287 Clientes' },
    { icon: TrendingUp, text: 'ROI de 800%' },
  ]

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white">
      
      {/* Main Footer Content */}
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1 - Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-xl">
                <TrendingUp className="w-7 h-7 text-white" strokeWidth={3} />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold leading-none">LeadGen Pro</span>
                <span className="text-xs text-white/60">Sistema de Leads 3.0</span>
              </div>
            </div>

            <p className="text-white/70 leading-relaxed mb-6">
              O sistema completo que gera leads qualificados 24/7 
              automaticamente para o seu negócio.
            </p>

            {/* Trust Badges Mini */}
            <div className="flex gap-2 flex-wrap">
              <div className="px-3 py-1 bg-green-600 text-white text-xs font-bold rounded-full">
                ⭐ 4.9/5
              </div>
              <div className="px-3 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
                🔥 Top #1
              </div>
            </div>
          </motion.div>

          {/* Column 2 - Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="w-1 h-5 bg-blue-500 rounded"></div>
              Navegação
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white hover:translate-x-2 transition-all inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 3 - Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="w-1 h-5 bg-purple-500 rounded"></div>
              Legal
            </h4>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-white/70 hover:text-white hover:translate-x-2 transition-all inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Column 4 - Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <div className="w-1 h-5 bg-green-500 rounded"></div>
              Contato
            </h4>
            
            <div className="space-y-4">
              <a 
                href="mailto:contato@leadgenpro.com"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
              >
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-sm">contato@leadgenpro.com</span>
              </a>

              <a 
                href="tel:+5511999999999"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
              >
                <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-sm">(11) 99999-9999</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/10 hover:bg-gradient-to-br hover:from-blue-500 hover:to-purple-600 rounded-lg flex items-center justify-center transition-all hover:scale-110"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Trust Badges Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-t border-b border-white/10"
        >
          {trustBadges.map((badge, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <badge.icon className="w-5 h-5 text-blue-400" />
              </div>
              <span className="text-sm text-white/70">{badge.text}</span>
            </div>
          ))}
        </motion.div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8">
          
          {/* Copyright */}
          <p className="text-white/50 text-sm text-center md:text-left">
            © {currentYear} LeadGen Pro. Todos os direitos reservados.
          </p>

          {/* Payment Methods (opcional) */}
          <div className="flex items-center gap-2">
            <span className="text-white/50 text-xs">Aceitamos:</span>
            <div className="flex gap-2">
              {['visa', 'mastercard', 'pix'].map((method) => (
                <div key={method} className="px-3 py-1 bg-white/10 rounded text-xs text-white/70 font-medium">
                  {method.toUpperCase()}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ========== WEBEXPRESS BADGE (OBRIGATÓRIO) ========== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="border-t border-white/10"
      >
        <div className="container mx-auto px-6 lg:px-12 py-8">
          <div className="text-center">
            <a 
              href="https://webexpress.net.br"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-4 rounded-xl transition-all duration-300 hover:scale-105 group bg-white/5 hover:bg-white/10 border border-white/10"
              title="WebExpress - Sites Profissionais em 3 Dias"
            >
              {/* Ícone */}
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                <svg 
                  className="w-6 h-6 text-white" 
                  fill="currentColor" 
                  viewBox="0 0 20 20"
                >
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                </svg>
              </div>
              
              {/* Texto */}
              <div className="text-left">
                <div className="text-[10px] font-medium uppercase tracking-wider text-white/40">
                  Site desenvolvido por
                </div>
                <div className="text-base font-bold tracking-wide text-white group-hover:text-blue-400 transition-colors">
                  WebExpress
                </div>
              </div>
              
              {/* Seta */}
              <svg 
                className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            
            {/* Tagline */}
            <p className="text-xs mt-4 text-white/30">
              Seu site profissional em 3 dias • Hospedagem gratuita • Performance 90+
            </p>
          </div>
        </div>
      </motion.div>
      {/* ================================================== */}
    </footer>
  )
}