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

## 🚀 Plan de Implementación

### ✅ Fase 1: Fundación (Completada)
- ✅ Proyecto Next.js inicializado
- ✅ Esquema de Prisma con 14 modelos
- ✅ Base de datos con datos de prueba
- ✅ Layout y homepage básicos

### 📅 Próximas Fases

**Fase 2: Autenticación** - Implementar registro/login y control de acceso por roles

**Fase 3: Gestión de Propiedades** - Búsqueda, filtros, y creación de propiedades

**Fase 4: Créditos y Reservas** - Sistema de paquetes de noches y validación de reservas

**Fase 5: Chat en Tiempo Real** - Socket.io para mensajería instantánea

**Fase 6: Reseñas** - Sistema de calificaciones y comentarios

**Fase 7: Panel Admin** - Dashboard con analíticas y gestión

**Fase 8: Testing y Deployment** - Tests completos y producción

## 🌟 Diferenciadores vs Airbnb

1. **WiFi Verificado**: Velocidades medidas por embajadores
2. **Seguridad Verificada**: Calificación de seguridad del edificio/área
3. **Servicio de Embajador**: Soporte personalizado local
4. **Precio Único Nacional**: Sin surge pricing
5. **Enfoque en Larga Estadía**: 14-90 noches
6. **Temporada Alta Bloqueada**: Fechas de alta demanda no disponibles

---

**Desarrollado para nómadas digitales en Colombia** 🇨🇴
