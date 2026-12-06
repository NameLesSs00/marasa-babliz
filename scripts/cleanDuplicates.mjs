const API_BASE_URL = 'https://marsoubble.runasp.net';
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjEiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJTdXBlckFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoia2E0NzY2MzExQGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL21vYmlsZXBob25lIjoiMDEwNjMwODQ1OTQiLCJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzk2NTYzNDM1fQ.OLWyjUcpoCZNdn4PX8kKav1_d9WA18_wDONuDfi_6qQ';

async function cleanDuplicates() {
  const headers = {
    'Authorization': `Bearer ${TOKEN}`,
    'Accept-Language': 'en'
  };

  console.log('🧹 Cleaning Duplicates...\n');
  let totalDeleted = 0;

  // 1. Clean FAQs
  console.log('📋 Cleaning FAQs...');
  try {
    const res = await fetch(`${API_BASE_URL}/api/Questions?PageSize=100`, { headers });
    const data = await res.json();
    const faqs = data.data || [];
    
    const seen = new Map();
    const toDelete = [];
    
    faqs.forEach(faq => {
      const key = faq.text.toLowerCase().trim();
      if (seen.has(key)) {
        toDelete.push(faq.id);
      } else {
        seen.set(key, faq.id);
      }
    });
    
    console.log(`  Found: ${faqs.length} total, ${seen.size} unique, ${toDelete.length} duplicates`);
    
    for (const id of toDelete) {
      try {
        await fetch(`${API_BASE_URL}/api/Questions/${id}`, { method: 'DELETE', headers });
        totalDeleted++;
        console.log(`  ✅ Deleted FAQ ${id}`);
        await new Promise(r => setTimeout(r, 200));
      } catch (e) {
        console.log(`  ❌ Failed FAQ ${id}`);
      }
    }
  } catch (error) {
    console.log(`  ❌ Error: ${error.message}`);
  }

  // 2. Clean Trip Types
  console.log('\n📦 Cleaning Trip Types...');
  try {
    const res = await fetch(`${API_BASE_URL}/api/TripTypes?PageSize=100`, { headers });
    const data = await res.json();
    const types = data.data || [];
    
    const seen = new Map();
    const toDelete = [];
    
    types.forEach(type => {
      const key = type.name.toLowerCase().trim();
      if (seen.has(key)) {
        toDelete.push(type.id);
      } else {
        seen.set(key, type.id);
      }
    });
    
    console.log(`  Found: ${types.length} total, ${seen.size} unique, ${toDelete.length} duplicates`);
    
    for (const id of toDelete) {
      try {
        await fetch(`${API_BASE_URL}/api/TripTypes/${id}`, { method: 'DELETE', headers });
        totalDeleted++;
        console.log(`  ✅ Deleted TripType ${id}`);
        await new Promise(r => setTimeout(r, 200));
      } catch (e) {
        console.log(`  ❌ Failed TripType ${id}`);
      }
    }
  } catch (error) {
    console.log(`  ❌ Error: ${error.message}`);
  }

  // 3. Clean Destinations
  console.log('\n🏝️  Cleaning Destinations...');
  try {
    const res = await fetch(`${API_BASE_URL}/api/Destinations?PageSize=100`, { headers });
    const data = await res.json();
    const dests = data.data || [];
    
    const seen = new Map();
    const toDelete = [];
    
    dests.forEach(dest => {
      const key = dest.name.toLowerCase().trim();
      if (seen.has(key)) {
        toDelete.push(dest.id);
      } else {
        seen.set(key, dest.id);
      }
    });
    
    console.log(`  Found: ${dests.length} total, ${seen.size} unique, ${toDelete.length} duplicates`);
    
    for (const id of toDelete) {
      try {
        await fetch(`${API_BASE_URL}/api/Destinations/${id}`, { method: 'DELETE', headers });
        totalDeleted++;
        console.log(`  ✅ Deleted Destination ${id}`);
        await new Promise(r => setTimeout(r, 200));
      } catch (e) {
        console.log(`  ❌ Failed Destination ${id}`);
      }
    }
  } catch (error) {
    console.log(`  ❌ Error: ${error.message}`);
  }

  // 4. Clean Trips
  console.log('\n🎯 Cleaning Trips...');
  try {
    const res = await fetch(`${API_BASE_URL}/api/Trips?PageSize=100&includeInactive=true`, { headers });
    const data = await res.json();
    const trips = data.data || [];
    
    const seen = new Map();
    const toDelete = [];
    
    trips.forEach(trip => {
      const key = trip.name.toLowerCase().trim();
      if (seen.has(key)) {
        toDelete.push(trip.id);
      } else {
        seen.set(key, trip.id);
      }
    });
    
    console.log(`  Found: ${trips.length} total, ${seen.size} unique, ${toDelete.length} duplicates`);
    
    for (const id of toDelete) {
      try {
        await fetch(`${API_BASE_URL}/api/Trips/${id}/deactivate`, { method: 'DELETE', headers });
        totalDeleted++;
        console.log(`  ✅ Deactivated Trip ${id}`);
        await new Promise(r => setTimeout(r, 200));
      } catch (e) {
        console.log(`  ❌ Failed Trip ${id}`);
      }
    }
  } catch (error) {
    console.log(`  ❌ Error: ${error.message}`);
  }

  console.log(`\n\n✅ Cleanup complete! Removed ${totalDeleted} duplicates.\n`);
}

cleanDuplicates().catch(console.error);
