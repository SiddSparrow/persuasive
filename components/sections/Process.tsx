import { CheckCircle, ArrowRight } from 'lucide-react'

export default function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Ativação Instantânea',
      description: 'Cadastro em 2 minutos. Responda 5 perguntas simples sobre seu negócio e está pronto.',
      duration: '2 minutos',
      visual: '/images/step-1.svg',
      highlights: [
        'Sem configuração técnica',
        'Sem instalação complicada',
        'Interface intuitiva'
      ]
    },
    {
      number: '02',
      title: 'Personalização Inteligente',
      description: 'Nossa IA cria sua estratégia personalizada baseada no seu nicho e público-alvo.',
      duration: '24 horas',
      visual: '/images/step-2.svg',
      highlights: [
        'IA analisa seu mercado',
        'Copy otimizada automaticamente',
        'Templates prontos para usar'
      ]
    },
    {
      number: '03',
      title: 'Geração de Leads',
      description: 'Comece a receber leads qualificados diretamente no seu WhatsApp, e-mail ou CRM.',
      duration: '48 horas',
      visual: '/images/step-3.svg',
      highlights: [
        'Leads chegam automaticamente',
        'Notificações em tempo real',
        'Integração com seu sistema'
      ]
    },
    {
      number: '04',
      title: 'Escale e Otimize',
      description: 'Acompanhe métricas ao vivo e otimize continuamente para maximizar seus resultados.',
      duration: 'Contínuo',
      visual: '/images/step-4.svg',
      highlights: [
        'Dashboard em tempo real',
        'Relatórios automáticos',
        'Suporte dedicado'
      ]
    }
  ]

  return (
    <section className=" bg-white">
      <div className="container mx-auto px-6 lg:px-12"
      style={{marginBottom:'3rem'}}>
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="text-purple-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Simples e Rápido
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            Como Funciona?
            <span className="block text-purple-600">Em 4 Passos Simples</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Você não precisa ser expert em marketing digital ou tecnologia. 
            Tornamos tudo <strong>ridiculamente fácil</strong>.
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-6xl mx-auto space-y-24">
          {steps.map((step, i) => (
            <div 
              key={i}
              className={`grid lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Content */}
              <div className={`space-y-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                
                {/* Number Badge */}
                <div className="inline-flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-xl">
                    <span className="text-3xl font-bold text-white">{step.number}</span>
                  </div>
                  <div className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full font-semibold text-sm">
                    ⏱️ {step.duration}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-xl text-gray-600 leading-relaxed">
                  {step.description}
                </p>

                {/* Highlights */}
                <div className="space-y-3 pt-4">
                  {step.highlights.map((highlight, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 font-medium">{highlight}</span>
                    </div>
                  ))}
                </div>

                {/* Connector Arrow (exceto último) */}
                {i < steps.length - 1 && (
                  <div className="hidden lg:block pt-8">
                    <div className="flex items-center gap-3 text-purple-600">
                      <ArrowRight className="w-8 h-8" strokeWidth={3} />
                      <span className="font-semibold">Próximo passo</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Visual */}
              <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="relative">
                  {/* Background Gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${
                    i % 2 === 0 ? 'from-blue-100 to-purple-100' : 'from-purple-100 to-pink-100'
                  } rounded-3xl transform rotate-3`}></div>
                  
                  {/* Main Visual */}
                  <div className="relative bg-white rounded-3xl p-8 shadow-2xl border-4 border-white">
                    <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center">
                      {/* Placeholder - Substitua por imagem real */}
                      <div className="text-center text-gray-400">
                        <div className="text-6xl mb-4">📊</div>
                        <p className="text-sm">Visual do Passo {i + 1}</p>
                      </div>
                      {/* <Image src={step.visual} alt={step.title} fill className="object-contain" /> */}
                    </div>
                  </div>

                  {/* Floating Badge */}
                  <div className="absolute -top-4 -right-4 bg-yellow-400 text-gray-900 font-bold px-6 py-3 rounded-full shadow-xl transform rotate-12">
                    Passo {i + 1}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Summary */}
        <div className="mt-24 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-3xl p-12 text-white text-center shadow-2xl">
            <h3 className="text-3xl lg:text-4xl font-bold mb-6">
              É Sério. É <span className="text-yellow-300">Assim</span> Que Funciona.
            </h3>
            <p className="text-xl mb-8 opacity-90">
              Sem complicação. Sem truques. Sem pegadinhas. 
              Você configura uma vez e colhe resultados para sempre.
            </p>
            <button className="px-12 py-6 bg-yellow-400 text-gray-900 font-bold text-xl rounded-full hover:bg-yellow-300 transition-all hover:scale-105 shadow-2xl">
              Começar Agora é Grátis →
            </button>
            <p className="text-sm mt-4 opacity-75">
              ✓ Sem cartão de crédito • ✓ Cancelamento a qualquer momento
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}