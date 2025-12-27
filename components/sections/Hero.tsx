'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowRight, Check, Star, Users, TrendingUp } from 'lucide-react'

export default function HeroPersuasive() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Lead captured:', email)
    // Integração com backend/CRM
  }

  return (
    <section className="relative sm:min-h-screen md:min-h-1/3  lg:min-h-1/3 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-800 overflow-hidden pt-20 lg:pt-24 ">
      {/* ↑ ADICIONADO pt-20 lg:pt-24 pra compensar navbar */}
      
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative container mx-auto px-4">
        {/* ↑ AJUSTADO padding: px-4 (mobile) e py-12 (menor) */}
        
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* ↑ REMOVIDO min-h e REDUZIDO gap pra mobile */}
          
          {/* Left - Copy Persuasivo */}
          <div className="space-y-6 lg:space-y-8 order-2 lg:order-1">
            {/* ↑ REDUZIDO space-y e ADICIONADO order pra mobile */}
            
            {/* Trust Badge */}
            {/* <div className="inline-flex items-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-sm rounded-full px-3 sm:px-5 py-2 border border-white/20">
              
              <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 border-2 border-white flex items-center justify-center">
                    
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="currentColor" />
                  </div>
                ))}
              </div>
              <span className="text-white text-xs sm:text-sm font-medium">
                
                Mais de 5.000 clientes satisfeitos
              </span>
            </div> */}

            {/* Headline (Problema + Promessa) */}
            <h1 className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1]">
              {/* ↑ TAMANHOS progressivos: mobile → tablet → desktop */}
              Dobre Seus Leads em
              <span className="block text-yellow-300">30 Dias ou Menos</span>
            </h1>

            {/* Subheadline (Benefício) */}
            <p className="text-base sm:text-lg lg:text-xl xl:text-2xl text-white/90 leading-relaxed">
              {/* ↑ TAMANHOS progressivos */}
              Sistema completo de geração de leads qualificados sem depender 
              de indicações ou anúncios caros.
            </p>

            {/* Bullet Points (Benefícios) */}
            <div className="space-y-3 lg:space-y-4">
              {/* ↑ MENOR espaço no mobile */}
              {[
                'Capture leads 24/7 no piloto automático',
                'Converta visitantes em clientes pagantes',
                'Aumente seu ROI em até 300%'
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-2 sm:gap-3">
                  {/* ↑ GAP menor no mobile */}
                  <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-green-400 flex items-center justify-center">
                    {/* ↑ ÍCONE menor no mobile */}
                    <Check className="w-3 h-3 sm:w-4 sm:h-4 text-green-900" strokeWidth={3} />
                  </div>
                  <span className="text-sm sm:text-base lg:text-lg text-white/90">
                    {/* ↑ TEXTO progressivo */}
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Form */}
            <form onSubmit={handleSubmit} className="bg-white rounded-xl lg:rounded-2xl p-2 shadow-2xl w-full">
              {/* ↑ FULL WIDTH no mobile */}
              <div className="flex flex-col sm:flex-row gap-2">
                {/* ↑ COLUNA no mobile, ROW no desktop */}
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Digite seu melhor e-mail"
                  className="flex-1 px-4 sm:px-6 py-3 sm:py-4 text-gray-900 placeholder-gray-400 outline-none rounded-lg sm:rounded-xl text-sm sm:text-base"
                  
                  required
                />
                <button
                  type="submit"
                  className="px-4 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg sm:rounded-xl hover:shadow-lg transition-all hover:scale-105 whitespace-nowrap flex items-center justify-center gap-2 text-sm sm:text-base"
                  
                >
                  <span className="hidden sm:inline">Quero Dobrar Meus Leads</span>
                  {/* ↑ TEXTO completo só no desktop */}
                  <span className="sm:hidden">Começar Agora</span>
                  {/* ↑ TEXTO curto no mobile */}
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
              
              {/* Trust Line */}
              <p className="text-[10px] sm:text-xs text-gray-500 mt-2 sm:mt-3 px-2 text-center sm:text-left">
                {/* ↑ MENOR no mobile + centralizado */}
                🔒 Seus dados estão seguros. Sem spam.
              </p>
            </form>

            {/* Social Proof Inline */}
            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 pt-4">
              {/* ↑ COLUNA no mobile */}
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300" />
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-white">5.287</p>
                  <p className="text-xs sm:text-sm text-white/70">Clientes Ativos</p>
                </div>
              </div>
              
              <div className="hidden sm:block w-px h-12 bg-white/20"></div>
              {/* ↑ DIVISOR só no desktop */}
              
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" />
                <div>
                  <p className="text-xl sm:text-2xl font-bold text-white">247%</p>
                  <p className="text-xs sm:text-sm text-white/70">ROI Médio</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Visual (Dashboard/Mockup/Vídeo) */}
          <div className="relative order-1 lg:order-2 w-full">
            {/* ↑ ORDER 1 no mobile (imagem primeiro) */}
            
            {/* Container com altura controlada */}
            <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:h-[500px] xl:h-[600px]">
              {/* ↑ ASPECT RATIO no mobile, ALTURA FIXA no desktop */}
              
              {/* Mockup de Dashboard */}
              <div className="relative w-full h-full rounded-xl lg:rounded-2xl overflow-hidden shadow-2xl border-4 lg:border-8 border-white/20 backdrop-blur-sm">
                {/* ↑ BORDA menor no mobile */}
                <Image
                  src="/images/dashboard.png"
                  alt="Dashboard Analytics"
                  fill
                  className="object-cover object-top"
                  
                  priority
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                />
                
                {/* Floating Stats Cards */}
                <div className="absolute top-3 right-3 lg:top-6 lg:right-6 bg-white rounded-lg lg:rounded-xl shadow-xl p-2 lg:p-4 animate-bounce">
                  {/* ↑ POSIÇÃO e PADDING menores no mobile */}
                  <p className="text-[10px] lg:text-xs text-gray-500 font-medium">Leads Hoje</p>
                  <p className="text-xl lg:text-3xl font-bold text-blue-600">+47</p>
                </div>

                <div className="absolute bottom-3 left-3 lg:bottom-6 lg:left-6 bg-white rounded-lg lg:rounded-xl shadow-xl p-2 lg:p-4">
                  {/* ↑ POSIÇÃO e PADDING menores no mobile */}
                  <p className="text-[10px] lg:text-xs text-gray-500 font-medium">Taxa de Conversão</p>
                  <p className="text-xl lg:text-3xl font-bold text-green-600">68%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - SÓ NO DESKTOP */}
      <div className="hidden lg:block absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        {/* ↑ ESCONDIDO no mobile */}
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white/60 rounded-full"></div>
        </div>
      </div>
    </section>
  )
}