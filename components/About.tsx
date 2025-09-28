import { Users, Award, Heart, Sparkles } from 'lucide-react'

const About = () => {
  return (
    <section id="nosotros" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sobre Nosotros
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            En VALKYRIA NAIL STUDIO, transformamos el cuidado de uñas en una experiencia única 
            que combina arte, técnica y dedicación personalizada.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-900">
                Nuestra Misión
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Crear una experiencia única de belleza y bienestar, donde cada cliente 
                recibe atención personalizada y cuidado de primera calidad. Nos especializamos 
                en manicuría profesional, utilizando las últimas técnicas y productos premium 
                para garantizar resultados excepcionales.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-gray-900">
                ¿Por qué elegirnos?
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <div className="bg-primary-100 p-2 rounded-full mt-0.5">
                    <Award className="h-4 w-4 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Experiencia Profesional</h4>
                    <p className="text-gray-600 text-sm">Años de experiencia en el cuidado y embellecimiento de uñas</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-primary-100 p-2 rounded-full mt-0.5">
                    <Sparkles className="h-4 w-4 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Productos Premium</h4>
                    <p className="text-gray-600 text-sm">Utilizamos solo productos de primera calidad y marcas reconocidas</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-primary-100 p-2 rounded-full mt-0.5">
                    <Heart className="h-4 w-4 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Atención Personalizada</h4>
                    <p className="text-gray-600 text-sm">Cada cliente recibe un trato único y cuidado especial</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="bg-primary-100 p-2 rounded-full mt-0.5">
                    <Users className="h-4 w-4 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Ambiente Acogedor</h4>
                    <p className="text-gray-600 text-sm">Espacio diseñado para tu comodidad y relajación</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative">
            <div className="bg-gradient-to-br from-primary-100 to-pink-100 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="bg-white p-6 rounded-full shadow-lg mb-6 mx-auto w-24 h-24 flex items-center justify-center">
                  <Sparkles className="h-12 w-12 text-primary-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Tu belleza,</h3>
                <h3 className="text-2xl font-bold text-primary-600 mb-4">nuestra pasión</h3>
                <p className="text-gray-600">
                  En VALKYRIA NAIL STUDIO, cada detalle cuenta para crear 
                  la experiencia perfecta.
                </p>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary-200 rounded-full"></div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-pink-200 rounded-full"></div>
            <div className="absolute top-1/2 -left-6 w-6 h-6 bg-purple-200 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
