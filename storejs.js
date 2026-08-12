// Store data per city
const stores = {
  seattle: {
    label: 'Seattle, WA',
    map: 'https://www.google.com/maps?q=Seattle,WA&output=embed',
    locations: [
      {
        name: 'Starbucks Reserve Roastery',
        address: '1124 Pike St, Seattle, WA 98101',
        phone: '(206) 624-0173',
        hours: 'Mon–Sun: 7:00 AM – 11:00 PM',
      },
      {
        name: 'Starbucks — 1st & Pike',
        address: '102 Pike St, Seattle, WA 98101',
        phone: '(206) 447-1575',
        hours: 'Mon–Sun: 6:00 AM – 9:00 PM',
      },
      {
        name: 'Starbucks — University Village',
        address: '2683 NE University Village St, Seattle, WA 98105',
        phone: '(206) 985-4050',
        hours: 'Mon–Sun: 5:30 AM – 10:00 PM',
      },
    ],
  },
  newyork: {
    label: 'New York, NY',
    map: 'https://www.google.com/maps?q=NewYork,NY&output=embed',
    locations: [
      {
        name: 'Starbucks — Empire State Building',
        address: '350 5th Ave, New York, NY 10118',
        phone: '(212) 736-9126',
        hours: 'Mon–Fri: 6:30 AM – 9:00 PM',
      },
      {
        name: 'Starbucks Reserve — Times Square',
        address: '1530 Broadway, New York, NY 10036',
        phone: '(212) 398-3100',
        hours: 'Mon–Sun: 6:00 AM – 11:00 PM',
      },
      {
        name: 'Starbucks — SoHo',
        address: '553 Broadway, New York, NY 10012',
        phone: '(212) 274-0500',
        hours: 'Mon–Sun: 6:30 AM – 9:30 PM',
      },
    ],
  },
  chicago: {
    label: 'Chicago, IL',
    map: 'https://www.google.com/maps?q=Chicago,IL&output=embed',
    locations: [
      {
        name: 'Starbucks Reserve Roastery',
        address: '646 Michigan Ave, Chicago, IL 60611',
        phone: '(312) 943-9150',
        hours: 'Mon–Sun: 7:00 AM – 11:00 PM',
      },
      {
        name: 'Starbucks — The Loop',
        address: '200 W Madison St, Chicago, IL 60606',
        phone: '(312) 263-3590',
        hours: 'Mon–Fri: 5:30 AM – 7:00 PM',
      },
      {
        name: 'Starbucks — Wrigleyville',
        address: '1010 W Addison St, Chicago, IL 60613',
        phone: '(773) 477-6400',
        hours: 'Mon–Sun: 5:00 AM – 10:00 PM',
      },
    ],
  },
  austin: {
    label: 'Austin, TX',
    map: 'https://www.google.com/maps?q=Austin,TX&output=embed',
    locations: [
      {
        name: 'Starbucks — South Congress',
        address: '1300 S Congress Ave, Austin, TX 78704',
        phone: '(512) 326-9000',
        hours: 'Mon–Sun: 6:00 AM – 10:00 PM',
      },
      {
        name: 'Starbucks — The Domain',
        address: '11410 Century Oaks Terrace, Austin, TX 78758',
        phone: '(512) 832-1000',
        hours: 'Mon–Sun: 6:00 AM – 10:00 PM',
      },
      {
        name: 'Starbucks — Downtown Austin',
        address: '600 Congress Ave, Austin, TX 78701',
        phone: '(512) 320-0900',
        hours: 'Mon–Fri: 5:30 AM – 8:00 PM',
      },
    ],
  },
  sanfrancisco: {
    label: 'San Francisco, CA',
    map: 'https://www.google.com/maps?q=SanFrancisco,CA&output=embed',
    locations: [
      {
        name: 'Starbucks Reserve Roastery',
        address: '748 Howard St, San Francisco, CA 94103',
        phone: '(415) 495-4700',
        hours: 'Mon–Sun: 7:00 AM – 11:00 PM',
      },
      {
        name: 'Starbucks — Union Square',
        address: '150 Powell St, San Francisco, CA 94102',
        phone: '(415) 362-4400',
        hours: 'Mon–Sun: 6:00 AM – 10:00 PM',
      },
      {
        name: 'Starbucks — Ferry Building',
        address: '1 Ferry Building, San Francisco, CA 94111',
        phone: '(415) 399-5040',
        hours: 'Mon–Sun: 6:00 AM – 9:00 PM',
      },
    ],
  },
  miami: {
    label: 'Miami, FL',
    map: 'https://www.google.com/maps?q=Miami,FL&output=embed',
    locations: [
      {
        name: 'Starbucks — South Beach',
        address: '936 Lincoln Rd, Miami Beach, FL 33139',
        phone: '(305) 532-6100',
        hours: 'Mon–Sun: 6:00 AM – 11:00 PM',
      },
      {
        name: 'Starbucks — Brickell',
        address: '900 Brickell Ave, Miami, FL 33131',
        phone: '(305) 377-1900',
        hours: 'Mon–Fri: 6:00 AM – 9:00 PM',
      },
      {
        name: 'Starbucks — Wynwood',
        address: '250 NW 24th St, Miami, FL 33127',
        phone: '(305) 573-6100',
        hours: 'Mon–Sun: 7:00 AM – 10:00 PM',
      },
    ],
  },
};

// Render store results for a selected city
function renderStores(cityKey) {
  const results = document.getElementById('storeResults');

  if (!cityKey || !stores[cityKey]) {
    results.innerHTML =
      '<p class="store-prompt">👇 Select a city above to see stores near you.</p>';
    return;
  }

  const city = stores[cityKey];

  // Build store list HTML
  const listHtml = city.locations
    .map(
      (loc) => `
      <div class="store-card">
        <h3>${loc.name}</h3>
        <p>📍 ${loc.address}</p>
        <p>📞 ${loc.phone}</p>
        <p class="store-hours">🕒 ${loc.hours}</p>
      </div>
    `,
    )
    .join('');

  results.innerHTML = `
    <div class="store-list">
      <h2>Stores in ${city.label}</h2>
      ${listHtml}
    </div>
    <div class="store-map">
      <iframe
        src="${city.map}"
        title="Map of Starbucks stores in ${city.label}"
        loading="lazy"
        allowfullscreen
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  `;
}

// Wire up the city selector
document.addEventListener('DOMContentLoaded', () => {
  const citySelect = document.getElementById('citySelect');

  citySelect.addEventListener('change', (e) => {
    renderStores(e.target.value);
  });
});
