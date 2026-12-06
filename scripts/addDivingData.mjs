const API_BASE_URL = 'https://marsoubble.runasp.net';
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjEiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJTdXBlckFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoia2E0NzY2MzExQGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL21vYmlsZXBob25lIjoiMDEwNjMwODQ1OTQiLCJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzk2NTYxMjM1fQ.4Gm9dl4dZAkbLdwvI4H2222M9t7dz9qji27l_qjKexs';

// Store created IDs for reference
const createdIds = {
  tripTypes: [],
  destinations: [],
  trips: []
};

// Helper: Create a simple 1x1 colored image as placeholder
function createPlaceholderImage(color, name) {
  // For Node.js, we'll download from placeholder service
  return fetch(`https://via.placeholder.com/800x600/${color}/ffffff?text=${encodeURIComponent(name)}`)
    .then(res => res.blob())
    .then(blob => new File([blob], `${name.toLowerCase().replace(/\s+/g, '-')}.jpg`, { type: 'image/jpeg' }));
}

// Helper: Download image from URL
async function downloadImage(url, filename) {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch ${url}`);
    const blob = await response.blob();
    return new File([blob], filename, { type: 'image/jpeg' });
  } catch (error) {
    console.log(`  ⚠️  Failed to download ${url}, using placeholder`);
    return createPlaceholderImage('3498db', filename);
  }
}

// PHASE 1: Add Trip Types
async function addTripTypes() {
  console.log('\n📦 PHASE 1: Adding Trip Types...');
  
  const tripTypes = [
    {
      name: 'Daily Diving',
      imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80',
      filename: 'daily-diving.jpg'
    },
    {
      name: 'Liveaboard Safari',
      imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
      filename: 'liveaboard-safari.jpg'
    },
    {
      name: 'Snorkeling Adventures',
      imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
      filename: 'snorkeling.jpg'
    },
    {
      name: 'Technical Diving',
      imageUrl: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=800&q=80',
      filename: 'technical-diving.jpg'
    }
  ];

  for (const type of tripTypes) {
    try {
      console.log(`\n  Creating: ${type.name}`);
      
      const imageFile = await downloadImage(type.imageUrl, type.filename);
      
      const formData = new FormData();
      formData.append('Name.En', type.name);
      formData.append('Name.Fr', type.name);
      formData.append('Name.Ru', type.name);
      formData.append('Name.Ro', type.name);
      formData.append('Name.It', type.name);
      formData.append('Image', imageFile);

      const response = await fetch(`${API_BASE_URL}/api/TripTypes`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${TOKEN}` },
        body: formData
      });

      if (response.ok) {
        const result = await response.json();
        const id = result.data?.id || result.Data?.id;
        createdIds.tripTypes.push({ id, name: type.name });
        console.log(`  ✅ Created: ${type.name} (ID: ${id})`);
      } else {
        console.log(`  ❌ Failed: ${type.name} - Status ${response.status}`);
        const error = await response.text();
        console.log(`     Error: ${error.substring(0, 200)}`);
      }
      
      await new Promise(r => setTimeout(r, 1000));
    } catch (error) {
      console.log(`  ❌ Error: ${type.name} - ${error.message}`);
    }
  }
}

// PHASE 2: Add Destinations
async function addDestinations() {
  console.log('\n\n🏝️  PHASE 2: Adding Destinations...');
  
  const destinations = [
    {
      name: 'Elphinstone Reef',
      imageUrl: 'https://images.unsplash.com/photo-1682687220795-796d3f6f7000?w=800&q=80',
      filename: 'elphinstone-reef.jpg',
      featured: true
    },
    {
      name: 'Abu Dabbab Bay',
      imageUrl: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=800&q=80',
      filename: 'abu-dabbab.jpg',
      featured: true
    },
    {
      name: 'Dolphin House',
      imageUrl: 'https://images.unsplash.com/photo-1607988795691-3d0147b43231?w=800&q=80',
      filename: 'dolphin-house.jpg',
      featured: true
    },
    {
      name: 'Salem Express Wreck',
      imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
      filename: 'salem-express.jpg',
      featured: false
    },
    {
      name: 'Marsa Shouna',
      imageUrl: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b?w=800&q=80',
      filename: 'marsa-shouna.jpg',
      featured: false
    }
  ];

  for (const dest of destinations) {
    try {
      console.log(`\n  Creating: ${dest.name}`);
      
      const imageFile = await downloadImage(dest.imageUrl, dest.filename);
      
      const formData = new FormData();
      formData.append('Name.En', dest.name);
      formData.append('Name.Fr', dest.name);
      formData.append('Name.Ru', dest.name);
      formData.append('Name.Ro', dest.name);
      formData.append('Name.It', dest.name);
      formData.append('IsFeatured', dest.featured.toString());
      formData.append('imageFile', imageFile);

      const response = await fetch(`${API_BASE_URL}/api/Destinations`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${TOKEN}` },
        body: formData
      });

      if (response.ok) {
        const result = await response.json();
        const id = result.data?.id || result.Data?.id;
        createdIds.destinations.push({ id, name: dest.name });
        console.log(`  ✅ Created: ${dest.name} (ID: ${id})`);
      } else {
        console.log(`  ❌ Failed: ${dest.name} - Status ${response.status}`);
        const error = await response.text();
        console.log(`     Error: ${error.substring(0, 200)}`);
      }
      
      await new Promise(r => setTimeout(r, 1000));
    } catch (error) {
      console.log(`  ❌ Error: ${dest.name} - ${error.message}`);
    }
  }
}

// PHASE 3: Add Trips
async function addTrips() {
  console.log('\n\n🎯 PHASE 3: Adding Group Trips...');
  
  if (createdIds.tripTypes.length === 0 || createdIds.destinations.length === 0) {
    console.log('  ⚠️  Skipping trips - missing trip types or destinations');
    return;
  }

  const dailyDivingType = createdIds.tripTypes.find(t => t.name === 'Daily Diving');
  const snorkelingType = createdIds.tripTypes.find(t => t.name === 'Snorkeling Adventures');
  const elphinstoneId = createdIds.destinations.find(d => d.name === 'Elphinstone Reef')?.id || createdIds.destinations[0]?.id;
  const dolphinHouseId = createdIds.destinations.find(d => d.name === 'Dolphin House')?.id || createdIds.destinations[1]?.id;
  const abuDabbabId = createdIds.destinations.find(d => d.name === 'Abu Dabbab Bay')?.id || createdIds.destinations[2]?.id;

  const trips = [
    {
      name: 'Elphinstone Reef Day Trip',
      description: 'Experience world-class diving at the legendary Elphinstone Reef. This full-day trip includes two dives along the dramatic walls where you may encounter hammerhead sharks, oceanic whitetips, and Napoleon wrasse. The reef drops to over 40 meters with stunning soft coral coverage and abundant pelagic life. Suitable for advanced divers only due to current and depth.',
      destinationId: elphinstoneId,
      tripTypeId: dailyDivingType?.id || 1,
      timeFrom: '07:00',
      durationValue: 8,
      durationType: 0, // Hours
      adultPrice: 95,
      childPrice: 75,
      infPrice: 0,
      category: 0, // Groups
      availabilityDayNo: [0, 1, 3, 5], // Sun, Mon, Wed, Fri
      highlights: [
        'Hammerhead shark encounters',
        'Dramatic vertical walls',
        'Oceanic whitetip sharks',
        'Napoleon wrasse and barracuda schools',
        'Vibrant soft coral coverage'
      ],
      includes: [
        'Hotel pickup and drop-off',
        'Two tank dives with guide',
        'All diving equipment',
        'Lunch and refreshments on board',
        'Dive insurance'
      ],
      excludes: [
        'Marine park fees (€5)',
        'Nitrox fills (+€7 per tank)',
        'Underwater camera rental',
        'Personal expenses'
      ],
      whatToBring: [
        'Diving certification card',
        'Logbook',
        'Swimwear and towel',
        'Sunscreen (reef-safe)',
        'Personal medication'
      ]
    },
    {
      name: 'Dolphin House Snorkeling Adventure',
      description: 'Swim with wild spinner dolphins in their natural habitat at the protected Sha\'ab Samadai reef. This family-friendly excursion includes snorkeling in crystal-clear turquoise waters over pristine coral gardens. The horseshoe-shaped lagoon is a resting area for pods of spinner dolphins, offering incredible wildlife encounters. Perfect for families and non-divers.',
      destinationId: dolphinHouseId,
      tripTypeId: snorkelingType?.id || 2,
      timeFrom: '08:30',
      durationValue: 6,
      durationType: 0, // Hours
      adultPrice: 55,
      childPrice: 35,
      infPrice: 0,
      category: 0, // Groups
      availabilityDayNo: [2, 4, 6, 0], // Tue, Thu, Sat, Sun
      highlights: [
        'Swim with wild spinner dolphins',
        'Protected marine reserve',
        'Pristine coral gardens',
        'Family-friendly activity',
        'Crystal-clear shallow waters'
      ],
      includes: [
        'Hotel transfers',
        'Snorkeling equipment (mask, fins, life jacket)',
        'Professional guide',
        'Lunch and soft drinks',
        'Marine park entry fee'
      ],
      excludes: [
        'Underwater photography service',
        'Wetsuit rental (+€5)',
        'Private transfers'
      ],
      whatToBring: [
        'Swimwear',
        'Towel',
        'Reef-safe sunscreen',
        'Underwater camera',
        'Hat and sunglasses'
      ]
    },
    {
      name: 'Abu Dabbab Turtle Bay Dive',
      description: 'Discover the magic of Abu Dabbab Bay, home to resident green sea turtles and the rare dugong (sea cow). This shore dive in a protected bay offers easy entry and shallow depths, making it perfect for beginners and those wanting a relaxed dive. The seagrass beds attract herbivorous marine life while the nearby coral reef hosts colorful reef fish, moray eels, and occasionally rays.',
      destinationId: abuDabbabId,
      tripTypeId: dailyDivingType?.id || 1,
      timeFrom: '09:00',
      durationValue: 5,
      durationType: 0, // Hours
      adultPrice: 45,
      childPrice: 35,
      infPrice: 0,
      category: 0, // Groups
      availabilityDayNo: [0, 1, 2, 3, 4, 5, 6], // All days
      highlights: [
        'Green sea turtle encounters guaranteed',
        'Chance to see dugongs',
        'Easy shore diving',
        'Seagrass beds and coral reefs',
        'Suitable for beginners'
      ],
      includes: [
        'Two shore dives with guide',
        'Full diving equipment',
        'Refreshments (water, tea, snacks)',
        'Dive insurance'
      ],
      excludes: [
        'Hotel transfers (+€10 per person)',
        'Marine park fees (€5)',
        'Lunch (available at beach restaurant)',
        'Equipment for second diver (+€15)'
      ],
      whatToBring: [
        'Diving certification',
        'Towel',
        'Change of clothes',
        'Sun protection',
        'Cash for extras'
      ]
    }
  ];

  for (const trip of trips) {
    try {
      console.log(`\n  Creating: ${trip.name}`);
      
      // Convert arrays to translation objects
      const toTranslation = (item) => ({
        en: item,
        fr: item,
        ru: item,
        ro: item,
        it: item
      });

      const payload = {
        destinationId: trip.destinationId,
        tripTypeId: trip.tripTypeId,
        name: toTranslation(trip.name),
        description: toTranslation(trip.description),
        timeFrom: trip.timeFrom,
        durationValue: trip.durationValue,
        durationType: trip.durationType,
        adultPrice: trip.adultPrice,
        childPrice: trip.childPrice,
        infPrice: trip.infPrice,
        category: trip.category,
        availabilityDayNo: trip.availabilityDayNo,
        highlights: trip.highlights.map(toTranslation),
        includes: trip.includes.map(toTranslation),
        excludes: trip.excludes.map(toTranslation),
        whatToBring: trip.whatToBring.map(toTranslation)
      };

      const response = await fetch(`${API_BASE_URL}/api/Trips`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const result = await response.json();
        const id = result.data?.id || result.Data?.id;
        createdIds.trips.push({ id, name: trip.name });
        console.log(`  ✅ Created: ${trip.name} (ID: ${id})`);
      } else {
        console.log(`  ❌ Failed: ${trip.name} - Status ${response.status}`);
        const error = await response.text();
        console.log(`     Error: ${error.substring(0, 300)}`);
      }
      
      await new Promise(r => setTimeout(r, 1500));
    } catch (error) {
      console.log(`  ❌ Error: ${trip.name} - ${error.message}`);
    }
  }
}

// Main execution
async function main() {
  console.log('🚀 Starting Marsa Alam Diving Data Population...');
  console.log('================================================\n');
  
  try {
    await addTripTypes();
    await addDestinations();
    await addTrips();
    
    console.log('\n\n📊 FINAL SUMMARY');
    console.log('================');
    console.log(`\n✅ Trip Types Created: ${createdIds.tripTypes.length}`);
    createdIds.tripTypes.forEach(t => console.log(`   - ${t.name} (ID: ${t.id})`));
    
    console.log(`\n✅ Destinations Created: ${createdIds.destinations.length}`);
    createdIds.destinations.forEach(d => console.log(`   - ${d.name} (ID: ${d.id})`));
    
    console.log(`\n✅ Trips Created: ${createdIds.trips.length}`);
    createdIds.trips.forEach(t => console.log(`   - ${t.name} (ID: ${t.id})`));
    
    console.log('\n\n🎉 Data population completed successfully!');
    console.log('\nNext steps:');
    console.log('1. Visit admin panel to verify data');
    console.log('2. Check user-facing pages (trips, destinations)');
    console.log('3. Upload additional images if needed\n');
    
  } catch (error) {
    console.error('\n\n❌ Fatal error:', error);
    process.exit(1);
  }
}

main();
