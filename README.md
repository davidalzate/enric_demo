# True Blueprint Beds (BDD)

**Plataforma de alojamiento para nómadas digitales en Colombia**

True Blueprint Beds es una plataforma tipo Airbnb diseñada específicamente para nómadas digitales y trabajadores remotos que buscan alojamiento de larga estancia en Colombia, con WiFi y seguridad verificados.

## 🚀 Características Principales

- ✅ **WiFi Verificado**: Velocidades medidas y confirmadas para trabajar sin interrupciones
- 🔒 **Seguridad Alta**: Edificios y áreas verificadas por embajadores locales
- 💰 **Precio Único Nacional**: Mismo precio por noche en todo Colombia, sin sorpresas
- 📅 **Sistema de Créditos**: Compra noches y úsalas en cualquier propiedad
- 💬 **Chat en Tiempo Real**: Comunicación directa entre huéspedes y embajadores
- ⭐ **Sistema de Reseñas**: Calificaciones verificadas de estadías completadas

## 📋 Requisitos del Sistema

- Node.js 18+
- npm o yarn
- SQLite (desarrollo) / PostgreSQL (producción)

## 🛠️ Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd workspace

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env.local
# Editar .env.local con tus configuraciones

# Generar cliente de Prisma
npm run db:generate

# Ejecutar migraciones
npm run db:migrate

# Poblar base de datos con datos de prueba
npm run db:seed

# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🗄️ Stack Tecnológico

### Frontend
- **Next.js 15**: Framework React con App Router
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Estilos utility-first
- **Redux Toolkit**: Manejo de estado global
- **Socket.io Client**: Chat en tiempo real

### Backend
- **Next.js API Routes**: API REST
- **Prisma**: ORM para base de datos
- **SQLite** (desarrollo) / **PostgreSQL** (producción)
- **JWT**: Autenticación basada en tokens
- **bcryptjs**: Hash de contraseñas
- **Socket.io**: WebSocket server

### Pagos
- **Stripe**: Procesamiento de pagos (mock en desarrollo)

## 👥 Roles de Usuario

### Guest (Huésped)
- Registrarse y gestionar perfil
- Comprar paquetes de noches con tarjeta de crédito
- Buscar propiedades por ciudad y filtros
- Reservar estadías usando créditos de noche
- Chat con embajador asignado
- Dejar reseñas después de la estadía

### Ambassador (Embajador)
- Asignado a ciudades/propiedades
- Validar propiedades (WiFi, camas, comodidades, seguridad)
- Actualizar campos de verificación
- Chat con huéspedes en sus reservas

### Admin (Administrador)
- Gestionar ciudades, propiedades, embajadores
- Configurar precios de noches y fechas de temporada alta
- Aprobar/rechazar propiedades
- Ver analíticas (noches vendidas/usadas, ocupación)

## 🧪 Credenciales de Prueba

Después de ejecutar `npm run db:seed`:

```
Admin:
  Email: admin@trueblueprintbeds.com
  Password: admin123

Ambassador:
  Email: carlos@ambassador.com
  Password: ambassador123

Guest:
  Email: maria.gonzalez@example.com
  Password: guest123
```

## 🔧 Scripts Disponibles

```bash
npm run dev          # Iniciar servidor de desarrollo
npm run build        # Construir para producción
npm run start        # Iniciar servidor de producción

# Prisma
npm run db:generate  # Generar cliente de Prisma
npm run db:push      # Sincronizar schema sin migración
npm run db:migrate   # Crear y aplicar migración
npm run db:seed      # Poblar base de datos con datos de prueba
npm run db:studio    # Abrir Prisma Studio
```

## 🚀 Estado de Implementación

### ✅ Fase 1: Fundación (COMPLETADA)

**Lo que está implementado (10-15% del proyecto):**
- ✅ Proyecto Next.js 15 con App Router y TypeScript
- ✅ Esquema de Prisma con 14 modelos completos y optimizados
- ✅ Base de datos SQLite (dev) con migraciones
- ✅ Script de seed con datos de prueba realistas (4 ciudades, 5 propiedades)
- ✅ Layout raíz y homepage con contenido en español
- ✅ Tailwind CSS configurado
- ✅ Todas las dependencias instaladas (Stripe, Socket.io, Redux, JWT, etc.)

**Mejoras recientes del schema:**
- ✅ HighSeasonDate actualizado con rangos de fechas y relación por ciudad
- ✅ Property mejorado con campos `neighborhood`, `lastVerifiedAt`, `verifiedById`
- ✅ Fechas de temporada alta asignadas por ciudad (ej: Cartagena en Navidad)

### 🚧 Lo que NO está implementado (85-90% pendiente)

**Backend (0% completo):**
- ❌ Todas las rutas API (`/api/auth`, `/api/properties`, `/api/bookings`, etc.)
- ❌ Autenticación JWT y middleware de protección
- ❌ Lógica de negocio (créditos, validación de reservas, pagos)
- ❌ Integración de Stripe para pagos
- ❌ Servidor Socket.io para chat en tiempo real

**Frontend (1/9 pantallas):**
- ✅ 1. Landing page (única pantalla implementada)
- ❌ 2. Login/Registro
- ❌ 3. Dashboard del huésped
- ❌ 4. Búsqueda y listado de propiedades
- ❌ 5. Detalle de propiedad
- ❌ 6. Compra de paquetes de noches
- ❌ 7. Detalle de reserva + chat
- ❌ 8. Formulario de reseñas
- ❌ 9. Panel de administración

**Infraestructura:**
- ❌ Componentes reutilizables (vacío)
- ❌ Redux store configurado (vacío)
- ❌ Definiciones de tipos TypeScript (vacío)
- ❌ Manejo de errores y estados de carga

### 📅 Próximas Fases (Roadmap)

**Fase 2: Autenticación** (6-8 horas)
- Implementar registro/login con JWT
- Middleware de protección de rutas
- Control de acceso por roles (Guest/Ambassador/Admin)

**Fase 3: Gestión de Propiedades** (8-10 horas)
- API de búsqueda con filtros (ciudad, WiFi, seguridad)
- Páginas de listado y detalle de propiedades
- Componentes: PropertyCard, SearchFilters, Gallery

**Fase 4: Créditos y Reservas** (8-10 horas)
- Sistema de compra de paquetes de noches
- Integración con Stripe
- Validación de disponibilidad y fechas de temporada alta
- Deducción de créditos al reservar

**Fase 5: Chat en Tiempo Real** (6-8 horas)
- Servidor Socket.io
- Interfaz de chat entre huéspedes y embajadores
- Historial de mensajes

**Fase 6: Reseñas** (4-6 horas)
- Sistema de calificaciones (1-5 estrellas)
- Formulario de reseñas post-estadía
- Visualización en detalle de propiedad

**Fase 7: Panel Admin** (8-10 horas)
- CRUD de ciudades, propiedades, paquetes
- Gestión de fechas de temporada alta
- Dashboard con analíticas
- Aprobación de propiedades

**Fase 8: Testing y Deployment** (6-8 horas)
- Tests unitarios e integración
- Optimización de rendimiento
- Deployment a producción

## 🌟 Diferenciadores vs Airbnb

1. **WiFi Verificado**: Velocidades medidas por embajadores
2. **Seguridad Verificada**: Calificación de seguridad del edificio/área
3. **Servicio de Embajador**: Soporte personalizado local
4. **Precio Único Nacional**: Sin surge pricing
5. **Enfoque en Larga Estadía**: 14-90 noches
6. **Temporada Alta Bloqueada**: Fechas de alta demanda no disponibles

---

**Desarrollado para nómadas digitales en Colombia** 🇨🇴
