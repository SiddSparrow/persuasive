export default function ProblemSection() {
  const problems = [
    {
      icon: '😰',
      title: 'Leads Caros Demais',
      description: 'Você gasta fortunas em anúncios mas os leads não convertem em vendas reais.'
    },
    {
      icon: '⏰',
      title: 'Tempo Desperdiçado',
      description: 'Horas perdidas prospectando manualmente sem resultado garantido.'
    },
    {
      icon: '📉',
      title: 'Fluxo Inconsistente',
      description: 'Um mês vendendo bem, outro mês seco. Sem previsibilidade de receita.'
    },
    {
      icon: '🤯',
      title: 'Concorrência Feroz',
      description: 'Seus concorrentes estão roubando seus clientes com estratégias melhores.'
    }
  ]

  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-red-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Você não está sozinho
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Reconhece Algum Desses
            <span className="block text-red-600">Problemas?</span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            80% dos empreendedores enfrentam esses desafios todos os dias. 
            E isso está matando o crescimento do seu negócio.
          </p>
        </div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {problems.map((problem, i) => (
            <div 
              key={i}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
            >
              <div className="text-5xl mb-4">{problem.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {problem.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>

        {/* Agitação */}
        <div className="max-w-3xl mx-auto text-center mt-16">
          <p className="text-xl text-gray-700 leading-relaxed">
            <strong className="text-gray-900">E o pior:</strong> Enquanto você luta 
            com esses problemas, seus concorrentes estão crescendo 10x mais rápido 
            usando sistemas automatizados de geração de leads.
          </p>
        </div>
      </div>
    </section>
  )
}