'use client'

import { Service } from '@/types/database'
import { formatDuration, formatPrice, generateWhatsAppUrl } from '@/lib/utils'
import { Clock, DollarSign, MessageCircle } from 'lucide-react'
import Image from 'next/image'

interface ServiceCardProps {
  service: Service
}

const ServiceCard = ({ service }: ServiceCardProps) => {
  const handleWhatsAppClick = () => {
    window.open(generateWhatsAppUrl(service), '_blank')
  }

  return (
    <div className="card group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      {/* Image placeholder or actual image */}
      <div className="relative h-48 mb-4 bg-gradient-to-br from-primary-50 to-pink-50 rounded-lg overflow-hidden">
        {service.image_url ? (
          <Image
            src={service.image_url}
            alt={service.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-primary-300">
              <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Service Info */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
          {service.name}
        </h3>
        
        <p className="text-gray-600 text-sm leading-relaxed">
          {service.description}
        </p>

        {/* Duration and Price */}
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center space-x-2 text-gray-500">
            <Clock className="h-4 w-4" />
            <span className="text-sm">{formatDuration(service.duration)}</span>
          </div>
          <div className="flex items-center space-x-2 text-primary-600 font-semibold">
            <DollarSign className="h-4 w-4" />
            <span>{formatPrice(service.price)}</span>
          </div>
        </div>

        {/* WhatsApp Button */}
        <button
          onClick={handleWhatsAppClick}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 group"
        >
          <MessageCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
          <span>Consultar por WhatsApp</span>
        </button>
      </div>
    </div>
  )
}

export default ServiceCard
