# VALKYRIA NAIL STUDIO - Aplicación Web

Aplicación web moderna y responsive para el salón de belleza VALKYRIA NAIL STUDIO, especializado en manicuría y cuidado de uñas.

## 🌟 Características

- **Diseño Moderno y Responsive**: Interfaz elegante que se adapta a todos los dispositivos
- **Panel de Administración**: Sistema completo para gestionar servicios (CRUD)
- **Integración WhatsApp**: Botones de contacto directo para consultas y reservas
- **Base de Datos**: Integración con Supabase para almacenamiento persistente
- **SEO Optimizado**: Meta tags y estructura optimizada para buscadores
- **Deployment Ready**: Listo para desplegar en Vercel

## 🚀 Tecnologías Utilizadas

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS
- **Base de Datos**: Supabase (PostgreSQL)
- **UI Components**: Lucide React Icons
- **Notifications**: React Hot Toast
- **Deployment**: Vercel

## 📋 Requisitos Previos

- Node.js 18+ 
- NPM o Yarn
- Cuenta de Supabase
- Cuenta de Vercel (para deployment)

## 🛠️ Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone <tu-repositorio>
cd valkyria-nail-studio
```

### 2. Instalar dependencias

```bash
npm install
# o
yarn install
```

### 3. Configurar Supabase

1. Crea una cuenta en [Supabase](https://supabase.com)
2. Crea un nuevo proyecto
3. Ve a SQL Editor y ejecuta el siguiente script:

```sql
-- Crear tabla de servicios
CREATE TABLE services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  duration INTEGER NOT NULL, -- en minutos
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índices para mejor performance
CREATE INDEX idx_services_created_at ON services(created_at);
CREATE INDEX idx_services_name ON services(name);

-- Insertar servicios de ejemplo
INSERT INTO services (name, description, duration, price) VALUES
('Manicuría Clásica', 'Limado, cutícula, esmaltado clásico. Incluye hidratación de manos.', 45, 2500.00),
('Manicuría Francesa', 'Elegante manicuría francesa con acabado perfecto y duradero.', 60, 3200.00),
('Nail Art Básico', 'Diseños simples y elegantes para personalizar tus uñas.', 75, 4000.00),
('Uñas de Gel', 'Esmaltado semipermanente con duración de hasta 3 semanas.', 90, 4500.00),
('Manicuría Spa', 'Tratamiento completo con exfoliación, masaje y hidratación profunda.', 120, 5500.00);
```

4. Ve a Settings > API y copia:
   - `Project URL`
   - `anon/public key`
   - `service_role key` (opcional, para funciones avanzadas)

### 4. Configurar variables de entorno

1. Copia el archivo `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

2. Edita `.env.local` con tus credenciales de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=tu_supabase_service_role_key
NEXT_PUBLIC_ADMIN_PASSWORD=tu_password_admin_personalizado
```

### 5. Ejecutar en desarrollo

```bash
npm run dev
# o
yarn dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🎯 Funcionalidades

### Para Clientes
- **Página Principal**: Información del negocio, servicios destacados
- **Catálogo de Servicios**: Lista completa con precios y descripciones
- **Contacto WhatsApp**: Botones para consultar servicios específicos
- **Información de Contacto**: Ubicación, horarios, teléfono, email

### Para Administradores
- **Panel de Administración**: Acceso en `/admin`
- **Gestión de Servicios**: Crear, editar y eliminar servicios
- **Dashboard**: Estadísticas básicas de servicios
- **Autenticación**: Sistema simple de login con contraseña

## 🚀 Deployment en Vercel

### 1. Preparar para deployment

```bash
npm run build
```

### 2. Subir a GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 3. Configurar Vercel

1. Ve a [Vercel](https://vercel.com) y conecta tu repositorio
2. En la configuración del proyecto, agrega las variables de entorno:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_ADMIN_PASSWORD`
3. Despliega el proyecto

## 🔧 Configuración Adicional

### Personalización del Design

El diseño utiliza Tailwind CSS con una paleta de colores personalizada centrada en tonos rosa/primary. Puedes modificar los colores en `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Modifica estos valores para cambiar el color principal
    500: '#ec4899', // Color principal
    600: '#db2777', // Color hover
    // ...
  }
}
```

### Personalización de Contenido

Puedes modificar la información del negocio editando:
- `components/Hero.tsx` - Sección principal
- `components/About.tsx` - Información sobre el negocio
- `components/Contact.tsx` - Datos de contacto
- `components/Footer.tsx` - Pie de página

### WhatsApp Integration

El número de WhatsApp se configura en `lib/utils.ts`:

```typescript
const phone = '5491167876971'; // Cambia por tu número
```

## 📱 Información del Negocio

- **Nombre**: VALKYRIA NAIL STUDIO
- **Email**: valkyriasnails@gmail.com
- **Teléfono**: +54 9 11 6787-6971
- **Dirección**: Av Acoyte 81, entre Av Rivadavia y Yerbal, Caballito
- **Horarios**: Lunes a Sábado: 9:00 - 19:00, Domingos: Cerrado

## 🔐 Seguridad

- **Autenticación Admin**: Sistema simple con contraseña (para producción considera implementar un sistema más robusto)
- **Variables de Entorno**: Credenciales sensibles protegidas
- **Supabase RLS**: Configura Row Level Security según tus necesidades

## 📄 Estructura del Proyecto

```
├── app/
│   ├── admin/page.tsx          # Panel de administración
│   ├── layout.tsx              # Layout principal
│   ├── page.tsx                # Página de inicio
│   └── globals.css             # Estilos globales
├── components/
│   ├── admin/                  # Componentes del panel admin
│   ├── Hero.tsx                # Sección hero
│   ├── Services.tsx            # Catálogo de servicios
│   ├── About.tsx               # Sobre nosotros
│   ├── Contact.tsx             # Contacto
│   └── ...
├── lib/
│   ├── supabase.ts             # Configuración Supabase
│   └── utils.ts                # Utilidades
├── types/
│   └── database.ts             # Tipos TypeScript
└── ...
```

## 🆘 Soporte

Si necesitas ayuda con la configuración o tienes preguntas:

1. Revisa la documentación de [Next.js](https://nextjs.org/docs)
2. Consulta la documentación de [Supabase](https://supabase.com/docs)
3. Revisa los logs de Vercel para errores de deployment

## 📝 Licencia

Este proyecto está desarrollado específicamente para VALKYRIA NAIL STUDIO.

---

¡Tu aplicación web está lista para llevar VALKYRIA NAIL STUDIO al mundo digital! 💅✨
