import { Check } from "lucide-react"



export default function OfferSection() {
  const bonuses = [
    { title: 'Módulo 1: Fundamentos', value: 'R$ 497' },
    { title: 'Módulo 2: Automação Avançada', value: 'R$ 697' },
    { title: 'Bônus: Templates Prontos', value: 'R$ 297' },
    { title: 'Bônus: Consultoria 1:1 (1h)', value: 'R$ 997' },
    { title: 'Bônus: Acesso Comunidade VIP', value: 'R$ 197' },
  ]

  const totalValue = 2685
  const offerPrice = 497

  return (
    <section className="py-24 bg-gradient-to-br from-gray-900 to-blue-900 text-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <p className="text-yellow-400 font-semibold text-sm uppercase tracking-wider mb-4">
              Oferta Especial
            </p>
            <h2 className="text-4xl lg:text-6xl font-bold mb-6">
              Tudo que Você Recebe
              <span className="block text-yellow-400">Hoje</span>
            </h2>
          </div>

          {/* Stack de Valor */}
          <div className="space-y-4 mb-12">
            {bonuses.map((bonus, i) => (
              <div 
                key={i}
                className="flex items-center justify-between bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
              >
                <div className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-green-400 flex items-center justify-center">
                    <Check className="w-5 h-5 text-green-900" strokeWidth={3} />
                  </div>
                  <span className="text-lg font-medium">{bonus.title}</span>
                </div>
                <span className="text-xl font-bold text-yellow-400">{bonus.value}</span>
              </div>
            ))}
          </div>

          {/* Pricing */}
          <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl p-12 shadow-2xl border-4 border-yellow-400">
            <div className="text-center space-y-6">
              
              {/* Valor Total */}
              <div>
                <p className="text-white/80 text-lg mb-2">Valor Total:</p>
                <p className="text-4xl font-bold line-through text-white/60">
                  R$ {totalValue.toLocaleString('pt-BR')}
                </p>
              </div>

              {/* Preço Oferta */}
              <div>
                <p className="text-yellow-400 font-semibold text-sm uppercase tracking-wider mb-2">
                  Preço Hoje (82% OFF)
                </p>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-2xl">R$</span>
                  <span className="text-7xl font-bold text-yellow-400">{offerPrice}</span>
                </div>
                <p className="text-white/80 mt-2">ou 12x de R$ 49,70</p>
              </div>

              {/* CTA */}
              <button className="w-full mt-8 px-12 py-6 bg-yellow-400 text-gray-900 font-bold text-2xl rounded-full hover:bg-yellow-300 transition-all hover:scale-105 shadow-2xl">
                GARANTIR MINHA VAGA AGORA →
              </button>

              {/* Garantia */}
              <div className="flex items-center justify-center gap-3 pt-6 border-t border-white/20">
                <div className="w-16 h-16 rounded-full bg-green-400 flex items-center justify-center">
                  <Check className="w-8 h-8 text-green-900" strokeWidth={3} />
                </div>
                <div className="text-left">
                  <p className="font-bold text-lg">Garantia de 30 Dias</p>
                  <p className="text-white/80">100% do seu dinheiro de volta, sem perguntas</p>
                </div>
              </div>
            </div>
          </div>

          {/* Urgência */}
          <div className="mt-12 text-center">
            <div className="inline-block bg-red-600 text-white px-6 py-3 rounded-full font-bold animate-pulse">
              ⚠️ OFERTA EXPIRA EM: 47:23:15
            </div>
            <p className="text-white/80 mt-4">
              Apenas 17 vagas restantes neste valor promocional
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
