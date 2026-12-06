import { writeFile } from 'fs/promises';

const API_BASE_URL = 'https://marsoubble.runasp.net';
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjEiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJTdXBlckFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoia2E0NzY2MzExQGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL21vYmlsZXBob25lIjoiMDEwNjMwODQ1OTQiLCJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzk2NTYxMjM1fQ.4Gm9dl4dZAkbLdwvI4H2222M9t7dz9qji27l_qjKexs';

const results = { tripTypes: [], destinations: [], trips: [] };

console.log('🚀 Starting data population...\n');

// Step 1: Add Destinations (JSON only, no images for now)
async function addDestinations() {
  console.log('📍 Adding Destinations...');
  
  const destinations = [
    { name: 'Elphinstone Reef', featured: true },
    { name: 'Abu Dabbab Bay', featured: true },
    { name: 'Dolphin House', featured: true },
    { name: 'Salem Express Wreck', featured: false },
    { name: 'Marsa Shouna', featured: false }
  ];

  for (const dest of destinations) {
    try {
      // Create minimal 1x1 image data
      const imageBlob = await fetch('https://via.placeholder.com/1').then(r => r.blob());
      const imageFile = new File([imageBlob], `${dest.name.toLowerCase().replace(/\s+/g, '-')}.jpg`, { type: 'image/jpeg' });
      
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

      const data = await response.json();
      if (response.ok && (data.data?.id || data.Data?.id)) {
        const id = data.data?.id || data.Data?.id;
        results.destinations.push({ id, name: dest.name });
        console.log(`  ✅ ${dest.name} (ID: ${id})`);
      } else {
        console.log(`  ❌ ${dest.name} - ${response.status}`);
      }
      
      await new Promise(r => setTimeout(r, 800));
    } catch (error) {
      console.log(`  ❌ ${dest.name} - ${error.message}`);
    }
  }
}

// Step 2: Add Trip Types
async function addTripTypes() {
  console.log('\n📦 Adding Trip Types...');
  
  const types = [
    'Daily Diving',
    'Liveaboard Safari',
    'Snorkeling Adventures',
    'Technical Diving'
  ];

  for (const name of types) {
    try {
      const imageBlob = await fetch('https://via.placeholder.com/1').then(r => r.blob());
      const imageFile = new File([imageBlob], `${name.toLowerCase().replace(/\s+/g, '-')}.jpg`, { type: 'image/jpeg' });
      
      const formData = new FormData();
      formData.append('Name.En', name);
      formData.append('Name.Fr', name);
      formData.append('Name.Ru', name);
      formData.append('Name.Ro', name);
      formData.append('Name.It', name);
      formData.append('Image', imageFile);

      const response = await fetch(`${API_BASE_URL}/api/TripTypes`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${TOKEN}` },
        body: formData
      });

      const data = await response.json();
      if (response.ok && (data.data?.id || data.Data?.id)) {
        const id = data.data?.id || data.Data?.id;
        results.tripTypes.push({ id, name });
        console.log(`  ✅ ${name} (ID: ${id})`);
      } else {
        console.log(`  ❌ ${name} - ${response.status}`);
      }
      
      await new Promise(r => setTimeout(r, 800));
    } catch (error) {
      console.log(`  ❌ ${name} - ${error.message}`);
    }
  }
}

// Step 3: Add Trips
async function addTrips() {
  console.log('\n🎯 Adding Trips...');
  
  if (results.destinations.length === 0 || results.tripTypes.length === 0) {
    console.log('  ⚠️  Skipped - missing destinations or trip types');
    return;
  }

  const dailyDiving = results.tripTypes.find(t => t.name === 'Daily Diving');
  const snorkeling = results.tripTypes.find(t => t.name === 'Snorkeling Adventures');
  
  const elphinstone = results.destinations.find(d => d.name === 'Elphinstone Reef');
  const dolphinHouse = results.destinations.find(d => d.name === 'Dolphin House');
  const abuDabbab = results.destinations.find(d => d.name === 'Abu Dabbab Bay');

  const toTrans = (text) => ({ en: text, fr: text, ru: text, ro: text, it: text });

  const trips = [
    {
      name: 'Elphinstone Reef Day Trip',
      description: 'Experience world-class diving at the legendary Elphinstone Reef. This full-day trip includes two dives along the dramatic walls where you may encounter hammerhead sharks, oceanic whitetips, and Napoleon wrasse.',
      destinationId: elphinstone?.id || results.destinations[0].id,
      tripTypeId: dailyDiving?.id || results.tripTypes[0].id,
      timeFrom: '07:00',
      durationValue: 8,
      durationType: 0,
      adultPrice: 95,
      childPrice: 75,
      infPrice: 0,
      category: 0,
      availabilityDayNo: [0, 1, 3, 5],
      highlights: ['Hammerhead shark encounters', 'Dramatic vertical walls', 'Oceanic whitetip sharks'].map(toTrans),
      includes: ['Hotel pickup and drop-off', 'Two tank dives with guide', 'All diving equipment'].map(toTrans),
      excludes: ['Marine park fees', 'Nitrox fills', 'Underwater camera rental'].map(toTrans),
      whatToBring: ['Diving certification card', 'Logbook', 'Swimwear and towel'].map(toTrans)
    },
    {
      name: 'Dolphin House Snorkeling',
      description: 'Swim with wild spinner dolphins in their natural habitat at the protected Sha\'ab Samadai reef. Perfect for families and non-divers.',
      destinationId: dolphinHouse?.id || results.destinations[1].id,
      tripTypeId: snorkeling?.id || results.tripTypes[1].id,
      timeFrom: '08:30',
      durationValue: 6,
      durationType: 0,
      adultPrice: 55,
      childPrice: 35,
      infPrice: 0,
      category: 0,
      availabilityDayNo: [2, 4, 6, 0],
      highlights: ['Swim with wild dolphins', 'Protected marine reserve', 'Family-friendly'].map(toTrans),
      includes: ['Hotel transfers', 'Snorkeling equipment', 'Lunch and drinks'].map(toTrans),
      excludes: ['Underwater photography', 'Wetsuit rental'].map(toTrans),
      whatToBring: ['Swimwear', 'Towel', 'Sunscreen'].map(toTrans)
    },
    {
      name: 'Abu Dabbab Turtle Bay',
      description: 'Discover Abu Dabbab Bay, home to resident green sea turtles and rare dugongs. Perfect for beginners with easy shore entry.',
      destinationId: abuDabbab?.id || results.destinations[2].id,
      tripTypeId: dailyDiving?.id || results.tripTypes[0].id,
      timeFrom: '09:00',
      durationValue: 5,
      durationType: 0,
      adultPrice: 45,
      childPrice: 35,
      infPrice: 0,
      category: 0,
      availabilityDayNo: [0, 1, 2, 3, 4, 5, 6],
      highlights: ['Sea turtle encounters', 'Rare dugongs', 'Easy shore diving'].map(toTrans),
      includes: ['Two shore dives', 'Full equipment', 'Refreshments'].map(toTrans),
      excludes: ['Hotel transfers', 'Marine park fees', 'Lunch'].map(toTrans),
      whatToBring: ['Diving certification', 'Towel', 'Sun protection'].map(toTrans)
    }
  ];

  for (const trip of trips) {
    try {
      const payload = {
        ...trip,
        name: toTrans(trip.name),
        description: toTrans(trip.description)
      };

      const response = await fetch(`${API_BASE_URL}/api/Trips`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${TOKEN}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      if (response.ok && (data.data?.id || data.Data?.id)) {
        const id = data.data?.id || data.Data?.id;
        results.trips.push({ id, name: trip.name });
        console.log(`  ✅ ${trip.name} (ID: ${id})`);
      } else {
        console.log(`  ❌ ${trip.name} - ${response.status}`);
        if (!response.ok) {
          console.log(`     ${JSON.stringify(data).substring(0, 150)}`);
        }
      }
      
      await new Promise(r => setTimeout(r, 1000));
    } catch (error) {
      console.log(`  ❌ ${trip.name} - ${error.message}`);
    }
  }
}

// Main
(async () => {
  try {
    await addDestinations();
    await addTripTypes();
    await addTrips();
    
    console.log('\n\n📊 SUMMARY');
    console.log('==========');
    console.log(`Destinations: ${results.destinations.length}`);
    console.log(`Trip Types: ${results.tripTypes.length}`);
    console.log(`Trips: ${results.trips.length}`);
    
    // Save IDs to file
    await writeFile('./created-ids.json', JSON.stringify(results, null, 2));
    console.log('\n✅ IDs saved to created-ids.json');
    console.log('🎉 Done!\n');
    
  } catch (error) {
    console.error('❌ Fatal error:', error.message);
    process.exit(1);
  }
})();
