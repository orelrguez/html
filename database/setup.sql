-- VALKYRIA NAIL STUDIO - Database Schema
-- Script para configurar la base de datos en Supabase

-- Eliminar tabla si existe (solo para reset completo)
-- DROP TABLE IF EXISTS services;

-- Crear tabla de servicios
CREATE TABLE IF NOT EXISTS services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(name) > 0),
  description TEXT NOT NULL CHECK (length(description) > 0),
  duration INTEGER NOT NULL CHECK (duration > 0), -- en minutos
  price DECIMAL(10,2) NOT NULL CHECK (price > 0),
  image_url TEXT, -- URL opcional para imagen del servicio
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices para mejor performance
CREATE INDEX IF NOT EXISTS idx_services_created_at ON services(created_at);
CREATE INDEX IF NOT EXISTS idx_services_name ON services(name);
CREATE INDEX IF NOT EXISTS idx_services_price ON services(price);

-- Función para actualizar updated_at automáticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger para actualizar updated_at
DROP TRIGGER IF EXISTS update_services_updated_at ON services;
CREATE TRIGGER update_services_updated_at
    BEFORE UPDATE ON services
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Insertar servicios de ejemplo para VALKYRIA NAIL STUDIO
INSERT INTO services (name, description, duration, price, image_url) VALUES
(
  'Manicuría Clásica',
  'Servicio completo de manicuría tradicional que incluye limado de uñas, cuidado de cutículas, esmaltado clásico y hidratación de manos. Perfecto para mantener tus uñas siempre impecables.',
  45,
  2500.00,
  NULL
),
(
  'Manicuría Francesa',
  'Elegante manicuría francesa con acabado perfecto y duradero. Incluye preparación completa de uñas, aplicación de base, esmaltado francés clásico y top coat para un brillo excepcional.',
  60,
  3200.00,
  NULL
),
(
  'Nail Art Básico',
  'Diseños simples y elegantes para personalizar tus uñas. Incluye hasta 3 técnicas de nail art por sesión: líneas, puntos, degradados o calcomanías. Dale un toque especial a tu manicuría.',
  75,
  4000.00,
  NULL
),
(
  'Uñas de Gel',
  'Esmaltado semipermanente con esmalte de gel de alta calidad. Duración de hasta 3 semanas sin descascararse. Incluye preparación, base, color y top coat con curado UV.',
  90,
  4500.00,
  NULL
),
(
  'Manicuría Spa Premium',
  'Tratamiento completo de lujo que incluye exfoliación de manos y antebrazos, masaje relajante con aceites esenciales, mascarilla hidratante, cuidado completo de uñas y esmaltado premium.',
  120,
  5500.00,
  NULL
),
(
  'Decoración Avanzada',
  'Nail art profesional con técnicas avanzadas: stamping, water marble, encapsulado, 3D, cristales y diseños personalizados. Transforma tus uñas en verdaderas obras de arte.',
  105,
  6000.00,
  NULL
),
(
  'Kapping de Uñas',
  'Sistema de uñas artificiales con tips o moldes, ideal para alargar uñas cortas o dañadas. Incluye limado, forma personalizada, pulido y esmaltado. Resultado natural y duradero.',
  150,
  7500.00,
  NULL
),
(
  'Pedicuría Clásica',
  'Cuidado completo de pies y uñas. Incluye remojo, exfoliación, lima de callos, cuidado de cutículas, limado de uñas y esmaltado. Relájate mientras cuidamos tus pies.',
  75,
  3500.00,
  NULL
)
ON CONFLICT DO NOTHING; -- Evita duplicados si ya existen servicios

-- Verificar que todo se creó correctamente
SELECT 
  'Tabla services creada correctamente' as status,
  COUNT(*) as total_services
FROM services;

-- Mostrar servicios insertados
SELECT 
  name,
  price,
  duration,
  created_at
FROM services
ORDER BY created_at;

-- Configuración de RLS (Row Level Security) - Opcional
-- Para mayor seguridad, puedes habilitar RLS:

-- ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Política para permitir lectura pública (servicios visibles para todos)
-- CREATE POLICY "Public services are viewable by everyone" ON services
--   FOR SELECT USING (true);

-- Política para permitir modificaciones solo a usuarios autenticados (administradores)
-- CREATE POLICY "Enable insert for authenticated users only" ON services
--   FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- CREATE POLICY "Enable update for authenticated users only" ON services
--   FOR UPDATE USING (auth.role() = 'authenticated');

-- CREATE POLICY "Enable delete for authenticated users only" ON services
--   FOR DELETE USING (auth.role() = 'authenticated');

-- Mensaje final
SELECT 'Base de datos configurada exitosamente para VALKYRIA NAIL STUDIO' as mensaje;
