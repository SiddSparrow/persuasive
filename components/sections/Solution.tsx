import { Check } from "lucide-react"

export default function SolutionSection() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 to-purple-700">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left - Video/Image */}
          <div className="relative">
            <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl">
              {/* Vídeo VSL aqui */}
              <iframe
                src="https://www.youtube.com/embed/1tjuhCdWPB4?si=ByufArRgPSzIuAil"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            
            {/* Play Button Overlay (se preferir thumbnail) */}
            {/* <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-20 h-20 rounded-full bg-red-600 hover:bg-red-700 transition-colors flex items-center justify-center">
                <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
              </button>
            </div> */}
          </div>

          {/* Right - Copy */}
          <div className="text-white space-y-6">
            <p className="text-yellow-300 font-semibold text-sm uppercase tracking-wider">
              A Solução que Você Esperava
            </p>
            
            <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
              Apresentamos o Sistema de
              <span className="block text-yellow-300">Lead Generation 3.0</span>
            </h2>

            <p className="text-xl text-white/90 leading-relaxed">
              O primeiro sistema completo que gera leads qualificados 24/7 
              automaticamente, mesmo enquanto você dorme.
            </p>

            <div className="space-y-4 pt-4">
              {[
                'Páginas de alta conversão otimizadas por IA',
                'Automação de follow-up por e-mail e WhatsApp',
                'Dashboard com métricas em tempo real',
                'Integração com seu CRM atual'
              ].map((feature, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-green-400 flex items-center justify-center mt-1">
                    <Check className="w-4 h-4 text-green-900" strokeWidth={3} />
                  </div>
                  <span className="text-lg">{feature}</span>
                </div>
              ))}
            </div>

            <button className="mt-8 px-10 py-5 bg-yellow-400 text-gray-900 font-bold text-lg rounded-full hover:bg-yellow-300 transition-all hover:scale-105 shadow-2xl">
              Quero Começar Agora →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}