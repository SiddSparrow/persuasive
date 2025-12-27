'use client'

import { useState, useEffect } from 'react'
import { X, Info } from 'lucide-react'

export default function DisclaimerModal() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Abre modal após 500ms
    const timer = setTimeout(() => {
      setIsOpen(true)
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  if (!isOpen) return null

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={() => setIsOpen(false)}
      >
        {/* Modal */}
        <div 
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-in fade-in zoom-in duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Fechar"
          >
            <X size={24} />
          </button>

          {/* Icon */}
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Info className="w-8 h-8 text-blue-600" />
          </div>

          {/* Content */}
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-gray-900">
              Modelo de Portfólio
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Este é um <strong>modelo demonstrativo</strong> criado para showcase. 
              Todos os dados, estatísticas e depoimentos são <strong>fictícios</strong> 
              e servem apenas para ilustrar o design e funcionalidade.
            </p>
          </div>

          {/* CTA */}
          <button
            onClick={() => setIsOpen(false)}
            className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-lg transition-all"
          >
            Entendi, Continuar
          </button>

          {/* Footer */}
          <p className="text-xs text-gray-400 text-center mt-4">
            Site desenvolvido por <a href="https://webexpress.net.br" target="_blank" rel="noopener" className="text-blue-600 hover:underline">WebExpress</a>
          </p>
        </div>
      </div>
    </>
  )
}