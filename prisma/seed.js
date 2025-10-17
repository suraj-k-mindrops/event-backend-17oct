
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Create locations
  const location1 = await prisma.location.create({
    data: {
      city: 'San Francisco',
      state: 'CA',
      country: 'USA',
      pincode: '94103',
    },
  });

  const location2 = await prisma.location.create({
    data: {
      city: 'New York',
      state: 'NY',
      country: 'USA',
      pincode: '10001',
    },
  });

  // Create event types
  const eventType1 = await prisma.eventType.create({
    data: {
      name: 'Wedding',
      description: 'A wedding ceremony and reception.',
    },
  });

  const eventType2 = await prisma.eventType.create({
    data: {
      name: 'Conference',
      description: 'A professional conference or summit.',
    },
  });

  // Create venues
  const venue1 = await prisma.venue.create({
    data: {
      name: 'The Grand Hall',
      type: 'Ballroom',
      capacity: 500,
      price_range: '$$$$',
      contact: '415-555-1234',
      address: '123 Main St, San Francisco, CA 94103',
      latitude: 37.7749,
      longitude: -122.4194,
      location_id: location1.location_id,
      rating: 4.8,
      description: 'A beautiful and spacious ballroom for large events.',
      images: {
        a: 'https://www.google.com'
      }
    },
  });

  const venue2 = await prisma.venue.create({
    data: {
      name: 'The Modern Loft',
      type: 'Loft',
      capacity: 150,
      price_range: '$$$',
      contact: '212-555-5678',
      address: '456 Broadway, New York, NY 10001',
      latitude: 40.7128,
      longitude: -74.006,
      location_id: location2.location_id,
      rating: 4.5,
      description: 'A stylish and modern loft for intimate gatherings.',
      images: {
        a: 'https://www.google.com'
      }
    },
  });

  // Create venue-event-type relationships
  await prisma.venueEventType.create({
    data: {
      venue_id: venue1.venue_id,
      event_type_id: eventType1.event_type_id,
    },
  });

  await prisma.venueEventType.create({
    data: {
      venue_id: venue2.venue_id,
      event_type_id: eventType2.event_type_id,
    },
  });

  // Create logistics services
  const logisticsService1 = await prisma.logisticsService.create({
    data: {
      name: 'SF Logistics',
      service_type: 'Transportation',
      contact: '415-555-9876',
      address: '789 Market St, San Francisco, CA 94103',
      location_id: location1.location_id,
      rating: 4.2,
      price_range: '$$',
      availability: true,
      description: 'Reliable transportation services for events.',
    },
  });

  // Create catering services
  const cateringService1 = await prisma.cateringService.create({
    data: {
      name: 'Gourmet Catering',
      cuisine_type: 'International',
      capacity: 1000,
      price_per_plate: 150.0,
      contact: '415-555-4321',
      address: '321 Oak St, San Francisco, CA 94103',
      location_id: location1.location_id,
      rating: 4.9,
      description: 'High-end catering for discerning clients.',
    },
  });

  // Create security agencies
  const securityAgency1 = await prisma.securityAgency.create({
    data: {
      name: 'SecureEvents',
      specialization: 'Event Security',
      guard_count: 50,
      contact: '415-555-8765',
      address: '654 Pine St, San Francisco, CA 94103',
      location_id: location1.location_id,
      price_range: '$$$',
      rating: 4.6,
      description: 'Professional security for events of all sizes.',
    },
  });

  // Create vendors
  const vendor1 = await prisma.vendor.create({
    data: {
      name: 'Floral Designs',
      category: 'Florist',
      contact: '415-555-3456',
      address: '987 Valencia St, San Francisco, CA 94103',
      location_id: location1.location_id,
      price_range: '$$',
      rating: 4.7,
      description: 'Beautiful floral arrangements for any occasion.',
    },
  });

  // Create gift shops
  const giftShop1 = await prisma.giftShop.create({
    data: {
      name: 'The Gift Box',
      speciality: 'Custom Gifts',
      contact: '415-555-6543',
      address: '111 Chestnut St, San Francisco, CA 94103',
      location_id: location1.location_id,
      price_range: '$$',
      rating: 4.4,
    },
  });

  // Create DJ services
  const djService1 = await prisma.djService.create({
    data: {
      name: 'DJ Jazzy',
      genre: 'Top 40',
      experience_years: 10,
      contact: '415-555-2345',
      address: '222 Mission St, San Francisco, CA 94103',
      location_id: location1.location_id,
      price_range: '$$$',
      rating: 4.8,
    },
  });

  // Create photographers
  const photographer1 = await prisma.photographer.create({
    data: {
      name: 'Picture Perfect',
      specialization: 'Wedding Photography',
      experience_years: 15,
      contact: '415-555-7890',
      address: '333 Post St, San Francisco, CA 94103',
      location_id: location1.location_id,
      price_range: '$$$$',
      rating: 4.9,
    },
  });

  // Create venue-service mappings
  await prisma.venueServiceMap.create({
    data: {
      venue_id: venue1.venue_id,
      service_type: 'logistics',
      service_id: logisticsService1.logistics_id,
      distance_km: 5.2,
    },
  });

  await prisma.venueServiceMap.create({
    data: {
      venue_id: venue1.venue_id,
      service_type: 'catering',
      service_id: cateringService1.catering_id,
      distance_km: 2.5,
    },
  });

  await prisma.venueServiceMap.create({
    data: {
      venue_id: venue1.venue_id,
      service_type: 'security',
      service_id: securityAgency1.agency_id,
      distance_km: 3.1,
    },
  });

  await prisma.venueServiceMap.create({
    data: {
      venue_id: venue1.venue_id,
      service_type: 'vendor',
      service_id: vendor1.vendor_id,
      distance_km: 4.5,
    },
  });

  await prisma.venueServiceMap.create({
    data: {
      venue_id: venue1.venue_id,
      service_type: 'giftshop',
      service_id: giftShop1.giftshop_id,
      distance_km: 6.3,
    },
  });

  await prisma.venueServiceMap.create({
    data: {
      venue_id: venue1.venue_id,
      service_type: 'dj',
      service_id: djService1.dj_id,
      distance_km: 1.8,
    },
  });

  await prisma.venueServiceMap.create({
    data: {
      venue_id: venue1.venue_id,
      service_type: 'photographer',
      service_id: photographer1.photographer_id,
      distance_km: 7.1,
    },
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
