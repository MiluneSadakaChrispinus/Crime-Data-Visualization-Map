let map = L.map('map').setView([-1.286389, 36.817223], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

let markersLayer = L.layerGroup().addTo(map);
let crimes = [];

// Load crimes from backend
async function loadCrimes() {
    const res = await fetch('http://localhost:5000/api/crimes');
    crimes = await res.json();
    applyFilters();
}

function applyFilters() {
    const selectedType = document.getElementById('crimeType').value;
    const startDateVal = document.getElementById('startDate').value;
    const endDateVal = document.getElementById('endDate').value;

    const startDate = startDateVal ? new Date(startDateVal) : new Date('2000-01-01');
    const endDate = endDateVal ? new Date(endDateVal) : new Date();

    // Clear previous markers and recent incidents
    markersLayer.clearLayers();
    const recentList = document.getElementById('recentIncidents');
    recentList.innerHTML = '';

    // Filter and add markers
    const filtered = crimes.filter(crime => {
        const crimeDate = new Date(crime.date_occurred);
        return (selectedType === 'All' || crime.crime_type === selectedType) &&
               crimeDate >= startDate && crimeDate <= endDate;
    });

    filtered.forEach(crime => {
        const marker = L.marker([crime.latitude, crime.longitude])
            .bindPopup(`<b>${crime.crime_type}</b><br>${crime.description}<br>${crime.date_occurred}`);
        markersLayer.addLayer(marker);

        const li = document.createElement('li');
        li.textContent = `${crime.date_occurred}: ${crime.crime_type} - ${crime.description}`;
        recentList.appendChild(li);
    });
}

// Initial load
loadCrimes();
