'use client'

import { useState, useEffect } from 'react'
import { Clock, AlertTriangle, TrendingUp, Users, Shield } from 'lucide-react'

export default function UrgencyCTA() {
  // Countdown Timer
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 47,
    seconds: 35
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev
        
        if (seconds > 0) {
          seconds--
        } else if (minutes > 0) {
          minutes--
          seconds = 59
        } else if (hours > 0) {
          hours--
          minutes = 59
          seconds = 59
        }
        
        return { hours, minutes, seconds }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const [spotsLeft, setSpotsLeft] = useState(17)

  return (
    <section className="relative py-24 bg-gradient-to-br from-red-600 via-orange-600 to-yellow-500 overflow-hidden">
      
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[url('/patterns/warning-stripes.svg')] animate-pulse"></div>
      </div>

      <div className="relative container mx-auto px-6 lg:px-12">
        <div className="max-w-5xl mx-auto">
          
          {/* Warning Badge */}
          <div className="flex justify-center mb-8 animate-bounce">
            <div className="inline-flex items-center gap-3 bg-white text-red-600 px-8 py-4 rounded-full font-bold text-lg shadow-2xl">
              <AlertTriangle className="w-6 h-6" />
              ATENÇÃO: OFERTA EXPIRANDO
            </div>
          </div>

          {/* Main Message */}
          <div className="text-center text-white mb-12">
            <h2 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Você Tem <span className="text-yellow-300">Menos de 24 Horas</span>
              <br />
              Para Garantir Este Preço
            </h2>
            <p className="text-2xl lg:text-3xl font-semibold opacity-90">
              Depois disso, o valor volta para R$ 2.685
            </p>
          </div>

          {/* Countdown Timer */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 lg:p-12 border-4 border-white/30 mb-12">
            <div className="flex items-center justify-center gap-3 mb-8">
              <Clock className="w-8 h-8 text-yellow-300 animate-pulse" />
              <p className="text-white font-bold text-xl">
                A OFERTA EXPIRA EM:
              </p>
            </div>

            {/* Timer Display */}
            <div className="grid grid-cols-3 gap-4 lg:gap-8 max-w-2xl mx-auto">
              {/* Hours */}
              <div className="bg-white rounded-2xl p-6 lg:p-8 text-center shadow-2xl">
                <div className="text-5xl lg:text-7xl font-bold text-red-600 mb-2">
                  {String(timeLeft.hours).padStart(2, '0')}
                </div>
                <div className="text-gray-600 font-semibold text-sm lg:text-base uppercase tracking-wider">
                  Horas
                </div>
              </div>

              {/* Minutes */}
              <div className="bg-white rounded-2xl p-6 lg:p-8 text-center shadow-2xl">
                <div className="text-5xl lg:text-7xl font-bold text-orange-600 mb-2">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </div>
                <div className="text-gray-600 font-semibold text-sm lg:text-base uppercase tracking-wider">
                  Minutos
                </div>
              </div>

              {/* Seconds */}
              <div className="bg-white rounded-2xl p-6 lg:p-8 text-center shadow-2xl">
                <div className="text-5xl lg:text-7xl font-bold text-yellow-600 mb-2 animate-pulse">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </div>
                <div className="text-gray-600 font-semibold text-sm lg:text-base uppercase tracking-wider">
                  Segundos
                </div>
              </div>
            </div>
          </div>

          {/* Scarcity Indicators */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {/* Spots Left */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/30 text-center">
              <Users className="w-10 h-10 text-yellow-300 mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-2">{spotsLeft}</div>
              <div className="text-white/90 font-medium">Vagas Restantes</div>
            </div>

            {/* People Watching */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/30 text-center">
              <TrendingUp className="w-10 h-10 text-green-300 mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-2">127</div>
              <div className="text-white/90 font-medium">Pessoas Nesta Página</div>
            </div>

            {/* Guarantee */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/30 text-center">
              <Shield className="w-10 h-10 text-blue-300 mx-auto mb-3" />
              <div className="text-4xl font-bold text-white mb-2">30</div>
              <div className="text-white/90 font-medium">Dias de Garantia</div>
            </div>
          </div>

          {/* Price Comparison */}
          <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl mb-8">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              
              {/* Before */}
              <div className="text-center lg:text-left">
                <p className="text-gray-500 font-semibold mb-2 uppercase text-sm">
                  Preço Normal (Amanhã)
                </p>
                <div className="flex items-center justify-center lg:justify-start gap-3">
                  <span className="text-2xl text-gray-400">R$</span>
                  <span className="text-6xl font-bold text-gray-400 line-through">2.685</span>
                </div>
              </div>

              {/* After */}
              <div className="text-center lg:text-right">
                <p className="text-green-600 font-bold mb-2 uppercase text-sm">
                  Seu Preço HOJE (82% OFF)
                </p>
                <div className="flex items-center justify-center lg:justify-end gap-3">
                  <span className="text-3xl text-green-600">R$</span>
                  <span className="text-7xl font-bold text-green-600">497</span>
                </div>
                <p className="text-gray-500 mt-2">ou 12x de R$ 49,70</p>
              </div>
            </div>

            {/* Savings Badge */}
            <div className="mt-8 text-center">
              <div className="inline-block bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full font-bold text-xl shadow-xl">
                💰 Você Economiza R$ 2.188 HOJE
              </div>
            </div>
          </div>

          {/* Main CTA */}
          <div className="text-center space-y-6">
            <button className="w-full lg:w-auto px-16 py-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold text-2xl lg:text-3xl rounded-full hover:shadow-2xl transition-all hover:scale-105 animate-pulse">
              GARANTIR MINHA VAGA AGORA →
            </button>

            {/* Trust Line */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-white">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-300" />
                <span className="font-medium">Pagamento 100% Seguro</span>
              </div>
              <div className="hidden md:block w-px h-4 bg-white/30"></div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-300" />
                <span className="font-medium">Acesso Imediato</span>
              </div>
              <div className="hidden md:block w-px h-4 bg-white/30"></div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-yellow-300" />
                <span className="font-medium">5.287 Alunos Ativos</span>
              </div>
            </div>
          </div>

          {/* Bottom Warning */}
          <div className="mt-12 bg-yellow-400 text-gray-900 rounded-2xl p-6 text-center shadow-xl">
            <p className="text-lg font-bold">
              ⚠️ IMPORTANTE: Após o timer zerar, o preço volta para R$ 2.685 sem aviso prévio
            </p>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-40 h-40 bg-red-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
    </section>
  )
}