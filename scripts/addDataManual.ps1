$token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjEiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJTdXBlckFkbWluIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvZW1haWxhZGRyZXNzIjoia2E0NzY2MzExQGdtYWlsLmNvbSIsImh0dHA6Ly9zY2hlbWFzLnhtbHNvYXAub3JnL3dzLzIwMDUvMDUvaWRlbnRpdHkvY2xhaW1zL21vYmlsZXBob25lIjoiMDEwNjMwODQ1OTQiLCJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzk2NTYxMjM1fQ.4Gm9dl4dZAkbLdwvI4H2222M9t7dz9qji27l_qjKexs"
$baseUrl = "https://marsoubble.runasp.net"

Write-Host "🚀 Adding diving data to Marsa Alam..." -ForegroundColor Cyan
Write-Host ""

$results = @{
    tripTypes = @()
    destinations = @()
    trips = @()
}

# Helper function to add Trip
function Add-Trip {
    param($name, $description, $destId, $typeId, $time, $duration, $adult, $child, $days, $highlights, $includes, $excludes, $bring)
    
    $toTrans = { param($text) @{ en=$text; fr=$text; ru=$text; ro=$text; it=$text } }
    
    $payload = @{
        destinationId = $destId
        tripTypeId = $typeId
        name = & $toTrans $name
        description = & $toTrans $description
        timeFrom = $time
        durationValue = $duration
        durationType = 0
        adultPrice = $adult
        childPrice = $child
        infPrice = 0
        category = 0
        availabilityDayNo = $days
        highlights = $highlights | ForEach-Object { & $toTrans $_ }
        includes = $includes | ForEach-Object { & $toTrans $_ }
        excludes = $excludes | ForEach-Object { & $toTrans $_ }
        whatToBring = $bring | ForEach-Object { & $toTrans $_ }
    } | ConvertTo-Json -Depth 10
    
    $headers = @{
        "Authorization" = "Bearer $token"
        "Content-Type" = "application/json"
    }
    
    try {
        $response = Invoke-RestMethod -Uri "$baseUrl/api/Trips" -Method Post -Headers $headers -Body $payload
        $id = if ($response.data.id) { $response.data.id } else { $response.Data.id }
        Write-Host "  ✅ $name (ID: $id)" -ForegroundColor Green
        return $id
    } catch {
        Write-Host "  ❌ $name - Error" -ForegroundColor Red
        return $null
    }
}

# Add Trips with hardcoded IDs (we'll get these after creating destinations/types)
Write-Host "🎯 Adding Trips..." -ForegroundColor Yellow
Write-Host "Note: You'll need to create destinations and trip types first through admin panel"
Write-Host "Then run this script with correct IDs"
Write-Host ""

# Example trip (you need to update IDs)
$tripId1 = Add-Trip `
    -name "Elphinstone Reef Day Trip" `
    -description "Experience world-class diving at the legendary Elphinstone Reef with hammerhead sharks." `
    -destId 1 `
    -typeId 1 `
    -time "07:00" `
    -duration 8 `
    -adult 95 `
    -child 75 `
    -days @(0,1,3,5) `
    -highlights @("Hammerhead sharks", "Dramatic walls", "Oceanic whitetips") `
    -includes @("Hotel pickup", "Two tank dives", "Equipment", "Lunch") `
    -excludes @("Marine park fees", "Nitrox", "Camera rental") `
    -bring @("Certification card", "Logbook", "Swimwear", "Towel")

Start-Sleep -Seconds 2

$tripId2 = Add-Trip `
    -name "Dolphin House Snorkeling" `
    -description "Swim with wild spinner dolphins at Sha'ab Samadai. Family-friendly snorkeling adventure." `
    -destId 2 `
    -typeId 2 `
    -time "08:30" `
    -duration 6 `
    -adult 55 `
    -child 35 `
    -days @(2,4,6,0) `
    -highlights @("Wild dolphins", "Marine reserve", "Family-friendly") `
    -includes @("Hotel transfers", "Snorkeling gear", "Lunch") `
    -excludes @("Photography service", "Wetsuit rental") `
    -bring @("Swimwear", "Towel", "Sunscreen", "Camera")

Start-Sleep -Seconds 2

$tripId3 = Add-Trip `
    -name "Abu Dabbab Turtle Bay" `
    -description "Shore diving with green sea turtles and rare dugongs. Perfect for beginners." `
    -destId 3 `
    -typeId 1 `
    -time "09:00" `
    -duration 5 `
    -adult 45 `
    -child 35 `
    -days @(0,1,2,3,4,5,6) `
    -highlights @("Sea turtles", "Dugongs", "Easy shore diving") `
    -includes @("Shore dives", "Equipment", "Refreshments") `
    -excludes @("Hotel transfers", "Marine fees", "Lunch") `
    -bring @("Certification", "Towel", "Sun protection", "Cash")

Write-Host ""
Write-Host "📊 Summary:" -ForegroundColor Cyan
Write-Host "Trips attempted: 3"
Write-Host ""
Write-Host "✅ Done! Check admin panel to verify." -ForegroundColor Green
