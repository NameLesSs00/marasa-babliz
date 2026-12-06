const API_BASE_URL = 'https://marsoubble.runasp.net';
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjEiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJTdXBlckFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoia2E0NzY2MzExQGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL21vYmlsZXBob25lIjoiMDEwNjMwODQ1OTQiLCJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzk2NTYzNDM1fQ.OLWyjUcpoCZNdn4PX8kKav1_d9WA18_wDONuDfi_6qQ';

const headers = {
  'Authorization': `Bearer ${TOKEN}`,
  'Accept-Language': 'en'
};

console.log('🔍 Checking for duplicates...\n');

// Get all FAQs
async function checkFAQs() {
  console.log('📋 Checking FAQs...');
  const response = await fetch(`${API_BASE_URL}/api/Questions?PageSize=200`, {
    headers
  });
  const data = await response.json();
  const faqs = data.data || data.Data || [];
  
  console.log(`  Total FAQs: ${faqs.length}`);
  
  // Find duplicates by text
  const seen = new Map();
  const duplicates = [];
  
  faqs.forEach(faq => {
    const key = faq.text.toLowerCase().trim();
    if (seen.has(key)) {
      duplicates.push(faq.id);
    } else {
      seen.set(key, faq.id);
    }
  });
  
  console.log(`  Unique FAQs: ${seen.size}`);
  console.log(`  Duplicates to remove: ${duplicates.length}`);
  
  return duplicates;
}

// Get all Trip Types
async function checkTripTypes() {
  console.log('\n📦 Checking Trip Types...');
  const response = await fetch(`${API_BASE_URL}/api/TripTypes?PageSize=200`, {
    headers
  });
  const data = await response.json();
  const types = data.data || data.Data || [];
  
  console.log(`  Total Trip Types: ${types.length}`);
  
  const seen = new Map();
  const duplicates = [];
  
  types.forEach(type => {
    const key = type.name.toLowerCase().trim();
    if (seen.has(key)) {
      duplicates.push(type.id);
    } else {
      seen.set(key, type.id);
    }
  });
  
  console.log(`  Unique Trip Types: ${seen.size}`);
  console.log(`  Duplicates to remove: ${duplicates.length}`);
  
  return duplicates;
}

// Get all Destinations
async function checkDestinations() {
  console.log('\n🏝️  Checking Destinations...');
  const response = await fetch(`${API_BASE_URL}/api/Destinations?PageSize=200`, {
    headers
  });
  const data = await response.json();
  const destinations = data.data || data.Data || [];
  
  console.log(`  Total Destinations: ${destinations.length}`);
  
  const seen = new Map();
  const duplicates = [];
  
  destinations.forEach(dest => {
    const key = dest.name.toLowerCase().trim();
    if (seen.has(key)) {
      duplicates.push(dest.id);
    } else {
      seen.set(key, dest.id);
    }
  });
  
  console.log(`  Unique Destinations: ${seen.size}`);
  console.log(`  Duplicates to remove: ${duplicates.length}`);
  
  return duplicates;
}

// Get all Trips
async function checkTrips() {
  console.log('\n🎯 Checking Trips...');
  const response = await fetch(`${API_BASE_URL}/api/Trips?PageSize=200&includeInactive=true`, {
    headers
  });
  const data = await response.json();
  const trips = data.data || data.Data || [];
  
  console.log(`  Total Trips: ${trips.length}`);
  
  const seen = new Map();
  const duplicates = [];
  
  trips.forEach(trip => {
    const key = trip.name.toLowerCase().trim();
    if (seen.has(key)) {
      duplicates.push(trip.id);
    } else {
      seen.set(key, trip.id);
    }
  });
  
  console.log(`  Unique Trips: ${seen.size}`);
  console.log(`  Duplicates to remove: ${duplicates.length}`);
  
  return duplicates;
}

// Delete duplicates
async function deleteFAQs(ids) {
  console.log('\n🗑️  Removing duplicate FAQs...');
  let deleted = 0;
  
  for (const id of ids) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/Questions/${id}`, {
        method: 'DELETE',
        headers
      });
      
      if (response.ok) {
        deleted++;
        console.log(`  ✅ Deleted FAQ ID: ${id}`);
      } else {
        console.log(`  ❌ Failed to delete FAQ ID: ${id}`);
      }
      
      await new Promise(r => setTimeout(r, 300));
    } catch (error) {
      console.log(`  ❌ Error deleting FAQ ${id}: ${error.message}`);
    }
  }
  
  return deleted;
}

async function deleteTripTypes(ids) {
  console.log('\n🗑️  Removing duplicate Trip Types...');
  let deleted = 0;
  
  for (const id of ids) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/TripTypes/${id}`, {
        method: 'DELETE',
        headers
      });
      
      if (response.ok) {
        deleted++;
        console.log(`  ✅ Deleted Trip Type ID: ${id}`);
      } else {
        console.log(`  ❌ Failed to delete Trip Type ID: ${id}`);
      }
      
      await new Promise(r => setTimeout(r, 300));
    } catch (error) {
      console.log(`  ❌ Error deleting Trip Type ${id}: ${error.message}`);
    }
  }
  
  return deleted;
}

async function deleteDestinations(ids) {
  console.log('\n🗑️  Removing duplicate Destinations...');
  let deleted = 0;
  
  for (const id of ids) {
    try {
      const response = await fetch(`${API_BASE_URL}/api/Destinations/${id}`, {
        method: 'DELETE',
        headers
      });
      
      if (response.ok) {
        deleted++;
        console.log(`  ✅ Deleted Destination ID: ${id}`);
      } else {
        console.log(`  ❌ Failed to delete Destination ID: ${id}`);
      }
      
      await new Promise(r => setTimeout(r, 300));
    } catch (error) {
      console.log(`  ❌ Error deleting Destination ${id}: ${error.message}`);
    }
  }
  
  return deleted;
}

async function deleteTrips(ids) {
  console.log('\n🗑️  Removing duplicate Trips...');
  let deleted = 0;
  
  for (const id of ids) {
    try {
      // Use deactivate endpoint instead of delete
      const response = await fetch(`${API_BASE_URL}/api/Trips/${id}/deactivate`, {
        method: 'DELETE',
        headers
      });
      
      if (response.ok) {
        deleted++;
        console.log(`  ✅ Deactivated Trip ID: ${id}`);
      } else {
        console.log(`  ❌ Failed to deactivate Trip ID: ${id}`);
      }
      
      await new Promise(r => setTimeout(r, 300));
    } catch (error) {
      console.log(`  ❌ Error deactivating Trip ${id}: ${error.message}`);
    }
  }
  
  return deleted;
}

// Main execution
async function main() {
  try {
    console.log('🚀 Duplicate Removal Tool');
    console.log('=========================\n');
    
    // Check for duplicates
    const faqDuplicates = await checkFAQs();
    const tripTypeDuplicates = await checkTripTypes();
    const destinationDuplicates = await checkDestinations();
    const tripDuplicates = await checkTrips();
    
    const totalDuplicates = faqDuplicates.length + tripTypeDuplicates.length + 
                           destinationDuplicates.length + tripDuplicates.length;
    
    if (totalDuplicates === 0) {
      console.log('\n✅ No duplicates found! Database is clean.\n');
      return;
    }
    
    console.log('\n' + '='.repeat(50));
    console.log(`\n⚠️  Found ${totalDuplicates} total duplicates`);
    console.log('\nProceeding with deletion...\n');
    console.log('='.repeat(50));
    
    // Delete duplicates
    const stats = {
      faqs: 0,
      tripTypes: 0,
      destinations: 0,
      trips: 0
    };
    
    if (faqDuplicates.length > 0) {
      stats.faqs = await deleteFAQs(faqDuplicates);
    }
    
    if (tripTypeDuplicates.length > 0) {
      stats.tripTypes = await deleteTripTypes(tripTypeDuplicates);
    }
    
    if (destinationDuplicates.length > 0) {
      stats.destinations = await deleteDestinations(destinationDuplicates);
    }
    
    if (tripDuplicates.length > 0) {
      stats.trips = await deleteTrips(tripDuplicates);
    }
    
    // Final summary
    console.log('\n\n' + '='.repeat(50));
    console.log('📊 FINAL SUMMARY');
    console.log('='.repeat(50));
    console.log(`\n✅ FAQs removed: ${stats.faqs}`);
    console.log(`✅ Trip Types removed: ${stats.tripTypes}`);
    console.log(`✅ Destinations removed: ${stats.destinations}`);
    console.log(`✅ Trips deactivated: ${stats.trips}`);
    console.log(`\n🎉 Total duplicates cleaned: ${stats.faqs + stats.tripTypes + stats.destinations + stats.trips}`);
    console.log('\n✨ Database cleanup completed!\n');
    
  } catch (error) {
    console.error('\n❌ Fatal error:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

main();
