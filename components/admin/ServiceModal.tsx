'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Service, ServiceInsert, ServiceUpdate } from '@/types/database'
import { X, Save, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

interface ServiceModalProps {
  service: Service | null
  onClose: () => void
  onSave: (service: Service) => void
}

const ServiceModal = ({ service, onClose, onSave }: ServiceModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    duration: 60,
    price: 0,
    image_url: ''
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (service) {
      setFormData({
        name: service.name,
        description: service.description,
        duration: service.duration,
        price: service.price,
        image_url: service.image_url || ''
      })
    }
  }, [service])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido'
    }

    if (!formData.description.trim()) {
      newErrors.description = 'La descripción es requerida'
    }

    if (formData.duration <= 0) {
      newErrors.duration = 'La duración debe ser mayor a 0'
    }

    if (formData.price <= 0) {
      newErrors.price = 'El precio debe ser mayor a 0'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      if (service) {
        // Update existing service
        const updateData: ServiceUpdate = {
          ...formData,
          image_url: formData.image_url || null,
          updated_at: new Date().toISOString()
        }

        const { data, error } = await supabase
          .from('services')
          .update(updateData)
          .eq('id', service.id)
          .select()
          .single()

        if (error) throw error

        toast.success('Servicio actualizado correctamente')
        onSave(data)
      } else {
        // Create new service
        const insertData: ServiceInsert = {
          ...formData,
          image_url: formData.image_url || null
        }

        const { data, error } = await supabase
          .from('services')
          .insert(insertData)
          .select()
          .single()

        if (error) throw error

        toast.success('Servicio creado correctamente')
        onSave(data)
      }
    } catch (error) {
      console.error('Error saving service:', error)
      toast.error('Error al guardar el servicio')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'duration' || name === 'price' ? parseFloat(value) || 0 : value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            {service ? 'Editar Servicio' : 'Agregar Servicio'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Nombre del Servicio *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`input ${errors.name ? 'border-red-300 focus:ring-red-500' : ''}`}
              placeholder="Ej: Manicuría Clásica"
            />
            {errors.name && <p className="text-red-600 text-xs mt-1">{errors.name}</p>}
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Descripción *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className={`textarea ${errors.description ? 'border-red-300 focus:ring-red-500' : ''}`}
              placeholder="Describe el servicio, qué incluye, beneficios, etc."
            />
            {errors.description && <p className="text-red-600 text-xs mt-1">{errors.description}</p>}
          </div>

          {/* Duration and Price */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
                Duración (minutos) *
              </label>
              <input
                type="number"
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                min="1"
                step="1"
                className={`input ${errors.duration ? 'border-red-300 focus:ring-red-500' : ''}`}
              />
              {errors.duration && <p className="text-red-600 text-xs mt-1">{errors.duration}</p>}
            </div>

            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                Precio (ARS) *
              </label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                className={`input ${errors.price ? 'border-red-300 focus:ring-red-500' : ''}`}
              />
              {errors.price && <p className="text-red-600 text-xs mt-1">{errors.price}</p>}
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label htmlFor="image_url" className="block text-sm font-medium text-gray-700 mb-1">
              URL de Imagen (opcional)
            </label>
            <input
              type="url"
              id="image_url"
              name="image_url"
              value={formData.image_url}
              onChange={handleChange}
              className="input"
              placeholder="https://ejemplo.com/imagen.jpg"
            />
            <p className="text-gray-500 text-xs mt-1">
              Agrega una URL de imagen para mostrar en el servicio
            </p>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn-primary inline-flex items-center space-x-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Guardando...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>{service ? 'Actualizar' : 'Crear'} Servicio</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ServiceModal
