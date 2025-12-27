'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react'

export default function TestimonialsPersuasive() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const testimonials = [
    {
      name: 'Carlos Silva',
      role: 'CEO, TechStart',
      image: '',
      rating: 5,
      text: 'Em apenas 2 meses, nossos leads aumentaram 320%. O ROI foi absurdo. Melhor investimento que já fiz no meu negócio.',
      result: '+320% leads em 60 dias'
    },
    {
      name: 'Ana Costa',
      role: 'Diretora de Marketing, GrowthCo',
      image: '',
      rating: 5,
      text: 'Reduzimos nosso CAC em 60% e dobramos a taxa de conversão. O sistema se pagou em menos de 3 semanas.',
      result: '-60% CAC | +100% conversão'
    },
    // Mais depoimentos...
  ]

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-4">
            Resultados Reais
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Mais de 5.000 Empresas
            <span className="block text-blue-600">Já Transformaram Seus Resultados</span>
          </h2>
          
          {/* Ratings */}
          <div className="flex items-center justify-center gap-2 mt-8">
            <div className="flex">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" />
              ))}
            </div>
            <span className="text-gray-600 font-medium">4.9/5 baseado em 1.247 avaliações</span>
          </div>
        </div>

        {/* Testimonial Slider */}
        <div className="max-w-4xl mx-auto relative">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-12 shadow-xl">
            
            {/* Quote Icon */}
            <Quote className="w-16 h-16 text-blue-600/20 mb-6" />

            {/* Content */}
            <div className="space-y-6">
              <p className="text-2xl text-gray-700 leading-relaxed italic">
                "{testimonials[currentSlide].text}"
              </p>

              {/* Result Badge */}
              <div className="inline-block bg-green-100 text-green-800 px-6 py-2 rounded-full font-bold">
                {testimonials[currentSlide].result}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
                {/* <Image
                  src={testimonials[currentSlide].image}
                  alt={testimonials[currentSlide].name}
                  width={60}
                  height={60}
                  className="rounded-full"
                /> */}
                <div>
                  <p className="font-bold text-gray-900">{testimonials[currentSlide].name}</p>
                  <p className="text-gray-600">{testimonials[currentSlide].role}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
              className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 hover:border-blue-600 flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setCurrentSlide(prev => Math.min(testimonials.length - 1, prev + 1))}
              className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 hover:border-blue-600 flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}