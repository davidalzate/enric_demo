import { PrismaClient, UserRole } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clean existing data
  await prisma.review.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.chatMessage.deleteMany();
  await prisma.nightPurchase.deleteMany();
  await prisma.userNightBalance.deleteMany();
  await prisma.ambassadorAssignment.deleteMany();
  await prisma.propertyAmenity.deleteMany();
  await prisma.propertyPhoto.deleteMany();
  await prisma.property.deleteMany();
  await prisma.city.deleteMany();
  await prisma.nightPackage.deleteMany();
  await prisma.highSeasonDate.deleteMany();
  await prisma.user.deleteMany();

  // Create Admin user
  console.log('Creating admin user...');
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@trueblueprintbeds.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'TBB',
      role: UserRole.ADMIN,
    },
  });

  // Create Ambassador users
  console.log('Creating ambassador users...');
  const ambassadorPassword = await bcrypt.hash('ambassador123', 10);

  const ambassador1 = await prisma.user.create({
    data: {
      email: 'carlos@ambassador.com',
      password: ambassadorPassword,
      firstName: 'Carlos',
      lastName: 'Rodríguez',
      phone: '+57 300 123 4567',
      role: UserRole.AMBASSADOR,
    },
  });

  const ambassador2 = await prisma.user.create({
    data: {
      email: 'maria@ambassador.com',
      password: ambassadorPassword,
      firstName: 'María',
      lastName: 'López',
      phone: '+57 310 234 5678',
      role: UserRole.AMBASSADOR,
    },
  });

  const ambassador3 = await prisma.user.create({
    data: {
      email: 'juan@ambassador.com',
      password: ambassadorPassword,
      firstName: 'Juan',
      lastName: 'Martínez',
      phone: '+57 320 345 6789',
      role: UserRole.AMBASSADOR,
    },
  });

  // Create Guest users
  console.log('Creating guest users...');
  const guestPassword = await bcrypt.hash('guest123', 10);

  const guest1 = await prisma.user.create({
    data: {
      email: 'maria.gonzalez@example.com',
      password: guestPassword,
      firstName: 'María',
      lastName: 'González',
      phone: '+1 555 123 4567',
      role: UserRole.GUEST,
    },
  });

  const guest2 = await prisma.user.create({
    data: {
      email: 'john.smith@example.com',
      password: guestPassword,
      firstName: 'John',
      lastName: 'Smith',
      phone: '+1 555 234 5678',
      role: UserRole.GUEST,
    },
  });

  // Create night balances for guests
  await prisma.userNightBalance.create({
    data: {
      userId: guest1.id,
      balance: 10,
      totalPurchased: 10,
      totalUsed: 0,
    },
  });

  await prisma.userNightBalance.create({
    data: {
      userId: guest2.id,
      balance: 20,
      totalPurchased: 20,
      totalUsed: 0,
    },
  });

  // Create Cities
  console.log('Creating cities...');

  const bogota = await prisma.city.create({
    data: {
      name: 'Bogotá',
      slug: 'bogota',
      description: 'Capital de Colombia, centro de negocios y cultura. La ciudad ofrece una mezcla única de modernidad y tradición.',
      imageUrl: '/images/cities/bogota.jpg',
    },
  });

  const medellin = await prisma.city.create({
    data: {
      name: 'Medellín',
      slug: 'medellin',
      description: 'Ciudad de la eterna primavera. Conocida por su innovación, clima perfecto y gente amable.',
      imageUrl: '/images/cities/medellin.jpg',
    },
  });

  const cartagena = await prisma.city.create({
    data: {
      name: 'Cartagena',
      slug: 'cartagena',
      description: 'Joya del Caribe colombiano. Ciudad histórica con playas hermosas y arquitectura colonial.',
      imageUrl: '/images/cities/cartagena.jpg',
    },
  });

  const cali = await prisma.city.create({
    data: {
      name: 'Cali',
      slug: 'cali',
      description: 'Capital de la salsa y ciudad deportiva. Clima cálido y cultura vibrante.',
      imageUrl: '/images/cities/cali.jpg',
    },
  });

  // Create Night Packages
  console.log('Creating night packages...');

  await prisma.nightPackage.createMany({
    data: [
      { name: 'Paquete 5 Noches', nights: 5, priceUSD: 150, discountPercent: 0 },
      { name: 'Paquete 10 Noches', nights: 10, priceUSD: 270, discountPercent: 10 },
      { name: 'Paquete 20 Noches', nights: 20, priceUSD: 480, discountPercent: 20 },
      { name: 'Paquete 30 Noches', nights: 30, priceUSD: 630, discountPercent: 30 },
    ],
  });

  // Create Properties
  console.log('Creating properties...');

  // Property 1: Bogotá
  const property1 = await prisma.property.create({
    data: {
      name: 'Apartamento Moderno Chapinero',
      description: 'Hermoso apartamento con WiFi ultrarrápido, perfecto para nómadas digitales. Ubicado en el corazón de Chapinero, cerca de cafés, restaurantes y espacios de coworking.',
      address: 'Calle 63 #7-45, Chapinero',
      neighborhood: 'Chapinero',
      cityId: bogota.id,
      ambassadorId: ambassador1.id,
      verifiedById: ambassador1.id,
      wifiSpeedMbps: 500,
      securityRating: 5,
      maxGuests: 2,
      bedroomCount: 1,
      bathroomCount: 1,
      isApproved: true,
      lastVerifiedAt: new Date('2025-11-15'),
      photos: {
        create: [
          { url: '/images/properties/prop1-1.jpg', isPrimary: true, order: 0 },
          { url: '/images/properties/prop1-2.jpg', isPrimary: false, order: 1 },
          { url: '/images/properties/prop1-3.jpg', isPrimary: false, order: 2 },
        ],
      },
      amenities: {
        create: [
          { name: 'WiFi 500 Mbps', category: 'Básico' },
          { name: 'Cocina equipada', category: 'Básico' },
          { name: 'Aire acondicionado', category: 'Confort' },
          { name: 'Escritorio de trabajo', category: 'Trabajo' },
          { name: 'Silla ergonómica', category: 'Trabajo' },
          { name: 'Monitor externo', category: 'Trabajo' },
        ],
      },
    },
  });

  // Property 2: Medellín
  const property2 = await prisma.property.create({
    data: {
      name: 'Loft Espacioso El Poblado',
      description: 'Loft moderno en El Poblado con excelente conectividad. Ideal para trabajar y explorar Medellín.',
      address: 'Carrera 43A #10-15, El Poblado',
      neighborhood: 'El Poblado',
      cityId: medellin.id,
      ambassadorId: ambassador2.id,
      verifiedById: ambassador2.id,
      wifiSpeedMbps: 300,
      securityRating: 4,
      maxGuests: 3,
      bedroomCount: 2,
      bathroomCount: 2,
      isApproved: true,
      lastVerifiedAt: new Date('2025-11-10'),
      photos: {
        create: [
          { url: '/images/properties/prop2-1.jpg', isPrimary: true, order: 0 },
          { url: '/images/properties/prop2-2.jpg', isPrimary: false, order: 1 },
        ],
      },
      amenities: {
        create: [
          { name: 'WiFi 300 Mbps', category: 'Básico' },
          { name: 'Cocina completa', category: 'Básico' },
          { name: 'Balcón', category: 'Confort' },
          { name: 'Espacio de trabajo', category: 'Trabajo' },
          { name: 'Lavadora', category: 'Básico' },
        ],
      },
    },
  });

  // Property 3: Cartagena
  const property3 = await prisma.property.create({
    data: {
      name: 'Apartamento Vista al Mar',
      description: 'Apartamento con vista al mar Caribe y WiFi confiable. Perfecto para combinar trabajo y playa.',
      address: 'Avenida San Martín #5-120, Bocagrande',
      neighborhood: 'Bocagrande',
      cityId: cartagena.id,
      ambassadorId: ambassador3.id,
      verifiedById: ambassador3.id,
      wifiSpeedMbps: 200,
      securityRating: 5,
      maxGuests: 4,
      bedroomCount: 2,
      bathroomCount: 2,
      isApproved: true,
      lastVerifiedAt: new Date('2025-11-20'),
      photos: {
        create: [
          { url: '/images/properties/prop3-1.jpg', isPrimary: true, order: 0 },
          { url: '/images/properties/prop3-2.jpg', isPrimary: false, order: 1 },
        ],
      },
      amenities: {
        create: [
          { name: 'WiFi 200 Mbps', category: 'Básico' },
          { name: 'Vista al mar', category: 'Confort' },
          { name: 'Aire acondicionado', category: 'Confort' },
          { name: 'Espacio de trabajo', category: 'Trabajo' },
          { name: 'Piscina', category: 'Entretenimiento' },
        ],
      },
    },
  });

  // Property 4: Bogotá
  const property4 = await prisma.property.create({
    data: {
      name: 'Estudio Compacto Usaquén',
      description: 'Estudio acogedor en Usaquén, con todo lo necesario para trabajar remotamente.',
      address: 'Calle 120 #7-50, Usaquén',
      neighborhood: 'Usaquén',
      cityId: bogota.id,
      ambassadorId: ambassador1.id,
      verifiedById: ambassador1.id,
      wifiSpeedMbps: 400,
      securityRating: 4,
      maxGuests: 1,
      bedroomCount: 1,
      bathroomCount: 1,
      isApproved: true,
      lastVerifiedAt: new Date('2025-11-12'),
      photos: {
        create: [
          { url: '/images/properties/prop4-1.jpg', isPrimary: true, order: 0 },
        ],
      },
      amenities: {
        create: [
          { name: 'WiFi 400 Mbps', category: 'Básico' },
          { name: 'Kitchenette', category: 'Básico' },
          { name: 'Escritorio amplio', category: 'Trabajo' },
          { name: 'Iluminación LED', category: 'Trabajo' },
        ],
      },
    },
  });

  // Property 5: Cali
  const property5 = await prisma.property.create({
    data: {
      name: 'Casa Completa San Antonio',
      description: 'Casa completa en el histórico barrio San Antonio. Ideal para grupos de nómadas digitales.',
      address: 'Carrera 8 #3-15, San Antonio',
      neighborhood: 'San Antonio',
      cityId: cali.id,
      ambassadorId: ambassador2.id,
      verifiedById: ambassador2.id,
      wifiSpeedMbps: 250,
      securityRating: 3,
      maxGuests: 6,
      bedroomCount: 3,
      bathroomCount: 3,
      isApproved: true,
      lastVerifiedAt: new Date('2025-11-08'),
      photos: {
        create: [
          { url: '/images/properties/prop5-1.jpg', isPrimary: true, order: 0 },
          { url: '/images/properties/prop5-2.jpg', isPrimary: false, order: 1 },
        ],
      },
      amenities: {
        create: [
          { name: 'WiFi 250 Mbps', category: 'Básico' },
          { name: 'Cocina grande', category: 'Básico' },
          { name: 'Sala de estar', category: 'Confort' },
          { name: '3 espacios de trabajo', category: 'Trabajo' },
          { name: 'Jardín', category: 'Entretenimiento' },
        ],
      },
    },
  });

  // Create High Season Dates (2025-2026 holidays)
  console.log('Creating high season dates...');

  await prisma.highSeasonDate.createMany({
    data: [
      {
        cityId: cartagena.id, // Cartagena is especially busy during Christmas
        startDate: new Date('2025-12-20'),
        endDate: new Date('2025-12-26'),
        description: 'Navidad - Cartagena',
      },
      {
        cityId: cartagena.id,
        startDate: new Date('2025-12-28'),
        endDate: new Date('2026-01-04'),
        description: 'Año Nuevo - Cartagena',
      },
      {
        cityId: null, // National holiday - applies to all cities
        startDate: new Date('2026-06-28'),
        endDate: new Date('2026-06-30'),
        description: 'San Pedro y San Pablo',
      },
      {
        cityId: null, // National holiday - applies to all cities
        startDate: new Date('2026-08-07'),
        endDate: new Date('2026-08-08'),
        description: 'Batalla de Boyacá',
      },
      {
        cityId: medellin.id, // Feria de las Flores in Medellín
        startDate: new Date('2026-08-01'),
        endDate: new Date('2026-08-10'),
        description: 'Feria de las Flores - Medellín',
      },
    ],
  });

  // Create sample bookings
  console.log('Creating sample bookings...');

  const booking1 = await prisma.booking.create({
    data: {
      guestId: guest1.id,
      propertyId: property1.id,
      checkInDate: new Date('2025-02-01'),
      checkOutDate: new Date('2025-02-06'),
      nightsCount: 5,
      creditsUsed: 5,
      status: 'COMPLETED',
      guestNotes: 'Llegaré en la tarde, alrededor de las 4 PM.',
    },
  });

  // Update guest1 balance (used 5 credits)
  await prisma.userNightBalance.update({
    where: { userId: guest1.id },
    data: {
      balance: 5,
      totalUsed: 5,
    },
  });

  // Create a review for the completed booking
  await prisma.review.create({
    data: {
      bookingId: booking1.id,
      guestId: guest1.id,
      propertyId: property1.id,
      rating: 5,
      comment: 'Excelente apartamento! El WiFi es realmente rápido y el espacio de trabajo es muy cómodo. Carlos fue un anfitrión muy atento. Definitivamente volveré.',
    },
  });

  // Create upcoming booking
  await prisma.booking.create({
    data: {
      guestId: guest2.id,
      propertyId: property2.id,
      checkInDate: new Date('2025-12-15'),
      checkOutDate: new Date('2025-12-25'),
      nightsCount: 10,
      creditsUsed: 10,
      status: 'CONFIRMED',
      guestNotes: 'Primera vez en Medellín, muy emocionado!',
    },
  });

  // Update guest2 balance (used 10 credits)
  await prisma.userNightBalance.update({
    where: { userId: guest2.id },
    data: {
      balance: 10,
      totalUsed: 10,
    },
  });

  // Create Ambassador assignments
  console.log('Creating ambassador assignments...');

  await prisma.ambassadorAssignment.createMany({
    data: [
      { ambassadorId: ambassador1.id, propertyId: property1.id },
      { ambassadorId: ambassador1.id, propertyId: property4.id },
      { ambassadorId: ambassador2.id, propertyId: property2.id },
      { ambassadorId: ambassador2.id, propertyId: property5.id },
      { ambassadorId: ambassador3.id, propertyId: property3.id },
    ],
  });

  // Create sample chat messages
  console.log('Creating sample chat messages...');

  await prisma.chatMessage.createMany({
    data: [
      {
        senderId: guest1.id,
        receiverId: ambassador1.id,
        propertyId: property1.id,
        message: 'Hola Carlos, tengo una pregunta sobre el WiFi',
        isRead: true,
      },
      {
        senderId: ambassador1.id,
        receiverId: guest1.id,
        propertyId: property1.id,
        message: 'Hola María! Claro, dime en qué puedo ayudarte',
        isRead: true,
      },
      {
        senderId: guest1.id,
        receiverId: ambassador1.id,
        propertyId: property1.id,
        message: '¿El router está en la sala o en el dormitorio?',
        isRead: false,
      },
    ],
  });

  console.log('✅ Database seed completed successfully!');
  console.log('\n📊 Summary:');
  console.log(`   - Users: ${await prisma.user.count()}`);
  console.log(`   - Cities: ${await prisma.city.count()}`);
  console.log(`   - Properties: ${await prisma.property.count()}`);
  console.log(`   - Night Packages: ${await prisma.nightPackage.count()}`);
  console.log(`   - Bookings: ${await prisma.booking.count()}`);
  console.log(`   - Reviews: ${await prisma.review.count()}`);
  console.log('\n🔑 Test credentials:');
  console.log('   Admin: admin@trueblueprintbeds.com / admin123');
  console.log('   Ambassador: carlos@ambassador.com / ambassador123');
  console.log('   Guest: maria.gonzalez@example.com / guest123');
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
