# Deployment Instructions - VALKYRIA NAIL STUDIO

## 🚀 Despliegue en Vercel - Guía Paso a Paso

### 1. Preparación del Código

```bash
# Asegúrate de que el build funciona localmente
npm run build

# Verifica que no hay errores
npm run start
```

### 2. Subir a GitHub

```bash
# Inicializar git (si no está inicializado)
git init

# Agregar archivos
git add .

# Commit inicial
git commit -m "Initial commit - VALKYRIA NAIL STUDIO website"

# Agregar origen remoto (reemplaza con tu repositorio)
git remote add origin https://github.com/tuusuario/valkyria-nail-studio.git

# Subir a GitHub
git push -u origin main
```

### 3. Configurar Supabase (si no está hecho)

1. Ve a [supabase.com](https://supabase.com)
2. Crea un proyecto nuevo
3. En SQL Editor, ejecuta el script de `database/setup.sql`
4. Ve a Settings > API y copia:
   - Project URL
   - anon public key

### 4. Configurar Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Conecta con GitHub
3. Importa el repositorio `valkyria-nail-studio`
4. En **Environment Variables**, agrega:

```
NEXT_PUBLIC_SUPABASE_URL=tu_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_supabase_anon_key  
NEXT_PUBLIC_ADMIN_PASSWORD=admin123
```

5. Click en **Deploy**

### 5. Configuración Post-Deployment

#### Dominio Personalizado (Opcional)
1. En Vercel Dashboard > Settings > Domains
2. Agrega tu dominio personalizado
3. Configura DNS según las instrucciones

#### Variables de Entorno Adicionales
- Para producción, cambia `NEXT_PUBLIC_ADMIN_PASSWORD` por algo más seguro
- Considera agregar analytics o tracking si necesitas

### 6. Verificaciones Post-Deployment

✅ **Checklist de verificación:**

- [ ] La página principal carga correctamente
- [ ] Los servicios se muestran desde Supabase
- [ ] Los botones de WhatsApp funcionan
- [ ] El panel admin (`/admin`) es accesible
- [ ] Se pueden crear/editar/eliminar servicios
- [ ] El diseño responsive funciona en móvil
- [ ] Los meta tags SEO están correctos

### 7. Mantenimiento

#### Actualizar Contenido
```bash
# Hacer cambios en el código
git add .
git commit -m "Update: descripción del cambio"
git push

# Vercel automáticamente re-desplegará
```

#### Backup de Base de Datos
- Supabase hace backups automáticos
- Para backup manual: Dashboard > Settings > Database > Backup

#### Monitoreo
- Vercel Analytics (gratis)
- Supabase Dashboard para monitoreo de DB
- Google Analytics (opcional)

### 8. Personalización Adicional

#### Cambiar Información de Contacto
Edita en los siguientes archivos:
- `components/Contact.tsx`
- `components/Footer.tsx`
- `lib/utils.ts` (número WhatsApp)

#### Cambiar Colores/Diseño
- `tailwind.config.js` para colores
- `app/globals.css` para estilos globales

#### Agregar/Modificar Secciones
- `app/page.tsx` - orden de secciones
- `components/` - componentes individuales

### 9. Solución de Problemas Comunes

**Error: Supabase connection failed**
- Verifica las variables de entorno
- Comprueba que las URLs no tengan espacios

**Error: Build failed**
- Revisa el log de Vercel
- Asegúrate que `npm run build` funcione localmente

**Error: Admin panel no funciona**
- Verifica `NEXT_PUBLIC_ADMIN_PASSWORD`
- Revisa localStorage en DevTools

**Error: WhatsApp no abre**
- Verifica el número en `lib/utils.ts`
- Asegúrate que tenga formato internacional

### 10. URLs Importantes

Una vez desplegado, tendrás:

- **Sitio principal**: `https://tu-app.vercel.app`
- **Panel admin**: `https://tu-app.vercel.app/admin`
- **GitHub repo**: `https://github.com/tuusuario/valkyria-nail-studio`
- **Vercel dashboard**: `https://vercel.com/dashboard`
- **Supabase dashboard**: `https://app.supabase.com/project/tu-proyecto`

### 11. Next Steps

Después del deployment exitoso:

1. **SEO**: Envía el sitio a Google Search Console
2. **Analytics**: Configura Google Analytics
3. **Social Media**: Comparte el link en redes sociales
4. **QR Code**: Genera un QR para el link del sitio
5. **Business Cards**: Incluye la URL en material promocional

---

¡Tu aplicación está lista para recibir clientes! 🎉💅

**Contacto del sitio web:**
- Email: valkyriasnails@gmail.com
- WhatsApp: +54 9 11 6787-6971
- Dirección: Av Acoyte 81, Caballito, Buenos Aires