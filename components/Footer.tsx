import Link from 'next/link'
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Información de contacto */}
          <div>
            <h3 className="text-lg font-semibold mb-4">VALKYRIA NAIL STUDIO</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-primary-400" />
                <span className="text-gray-300">
                  Av Acoyte 81, entre Av Rivadavia y Yerbal, Caballito
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-400" />
                <a 
                  href="tel:+5491167876971" 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  +54 9 11 6787-6971
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-400" />
                <a 
                  href="mailto:valkyriasnails@gmail.com" 
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  valkyriasnails@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <div className="space-y-2">
              <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                Inicio
              </a>
              <a href="#servicios" className="block text-gray-300 hover:text-white transition-colors">
                Servicios
              </a>
              <a href="#nosotros" className="block text-gray-300 hover:text-white transition-colors">
                Nosotros
              </a>
              <a href="#contacto" className="block text-gray-300 hover:text-white transition-colors">
                Contacto
              </a>
            </div>
          </div>

          {/* Redes sociales */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Síguenos</h3>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-lg hover:bg-primary-600 transition-colors duration-200"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 p-3 rounded-lg hover:bg-primary-600 transition-colors duration-200"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
            <p className="text-gray-400 text-sm mt-4">
              Horarios de atención:<br />
              Lunes a Sábado: 9:00 - 19:00<br />
              Domingos: Cerrado
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} VALKYRIA NAIL STUDIO. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
