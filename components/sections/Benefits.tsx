import { Rocket, TrendingUp, Clock, Shield, Zap, Target, Users, BarChart } from 'lucide-react'

export default function BenefitsSection() {
  const benefits = [
    {
      icon: TrendingUp,
      title: 'Aumente Suas Vendas em 300%',
      description: 'Sistema comprovado que multiplica seus resultados sem aumentar seu time ou orçamento.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Clock,
      title: 'Economize 20 Horas por Semana',
      description: 'Automação inteligente que trabalha 24/7 enquanto você foca no que realmente importa.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Target,
      title: 'Leads 90% Mais Qualificados',
      description: 'Atraia apenas clientes prontos para comprar, eliminando "curiosos" e desperdiçadores de tempo.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Zap,
      title: 'Resultados em 48 Horas',
      description: 'Comece a gerar seus primeiros leads qualificados em menos de 2 dias após a ativação.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Shield,
      title: 'Previsibilidade Total',
      description: 'Nunca mais sofra com meses ruins. Tenha um fluxo constante e previsível de oportunidades.',
      color: 'from-red-500 to-pink-600'
    },
    {
      icon: BarChart,
      title: 'ROI de Até 800%',
      description: 'Cada real investido retorna até 8x. O sistema se paga sozinho em menos de 30 dias.',
      color: 'from-indigo-500 to-purple-600'
    },
    {
      icon: Users,
      title: 'Escale Sem Contratar',
      description: 'Cresça sua operação sem precisar aumentar equipe. Atenda 10x mais com a mesma estrutura.',
      color: 'from-teal-500 to-cyan-600'
    },
    {
      icon: Rocket,
      title: 'Domine Seu Mercado',
      description: 'Deixe seus concorrentes comendo poeira enquanto você domina seu nicho com autoridade.',
      color: 'from-orange-500 to-red-600'
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Transformação Garantida
          </p>
          <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
            O Que Você Vai
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Conquistar
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Não vendemos software. Vendemos <strong>resultados concretos</strong> que 
            transformam negócios estagnados em máquinas de crescimento.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, i) => (
            <div 
              key={i}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2"
            >
              {/* Icon with Gradient */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                <benefit.icon className="w-8 h-8 text-white" strokeWidth={2} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight">
                {benefit.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {benefit.description}
              </p>

              {/* Hover Effect */}
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${benefit.color} transform scale-x-0 group-hover:scale-x-100 transition-transform rounded-b-2xl`}></div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-2xl font-bold text-gray-900 mb-6">
            Imagine ter <span className="text-blue-600">todos esses benefícios</span> trabalhando 
            para você <span className="text-purple-600">24 horas por dia</span>
          </p>
          <button className="px-10 py-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-lg rounded-full hover:shadow-2xl transition-all hover:scale-105">
            Quero Esses Resultados Agora →
          </button>
        </div>
      </div>
    </section>
  )
}