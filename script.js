// Initialize map
var map = L.map('map').setView([20, 0], 2);
L.tileLayer('https://api.mapbox.com/styles/v1/{id}/tiles/{z}/{x}/{y}?access_token={accessToken}', {
    attribution: '&copy; OpenStreetMap contributors, © Mapbox',
    maxZoom: 18,
    id: 'mapbox/satellite-streets-v11',
    accessToken: 'pk.eyJ1IjoibWUtbWV3IiwiYSI6ImNtaWVlaGZxbTAxcXczZXNnaW9zNGUxaTQifQ.lvM41P5pbapCRPKUrTaItw'
}).addTo(map);

// Modal functions
function onCountryClick(name, legalType, features, impact, entry, flagUrl) {
    const modal = document.getElementById('country-info');
    const content = document.querySelector('.modal-content');

    // Set background color by legal type
    content.classList.remove('modal-common','modal-civil','modal-religious','modal-hybrid');
    if (legalType === 'Common Law') content.classList.add('modal-common');
    else if (legalType === 'Civil Law') content.classList.add('modal-civil');
    else if (legalType === 'Religious') content.classList.add('modal-religious');
    else content.classList.add('modal-hybrid');

    document.getElementById('country-name').innerText = name;
    document.getElementById('country-flag').src = flagUrl;
    document.getElementById('features').innerHTML = `<ul>${features.map(f => `<li>${f}</li>`).join('')}</ul>`;
    document.getElementById('impact').innerHTML = `<ul>${impact.map(f => `<li>${f}</li>`).join('')}</ul>`;
    document.getElementById('entry').innerHTML = entry;

    // Show first tab and scroll to top
    openTab('features');
    modal.scrollTop = 0;

    modal.style.display = 'block';
}

function closeInfo() { document.getElementById('country-info').style.display = 'none'; }

function openTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(t => t.style.display = 'none');

    const btns = document.querySelectorAll('.tab-btn');
    btns.forEach(b => b.classList.remove('active'));

    document.getElementById(tabName).style.display = 'block';
    document.querySelector(`.tab-btn[onclick="openTab('${tabName}')"]`).classList.add('active');
}

// Country data - full 15
var countries = [
    {
        name: 'United States', lat: 37.0902, lon: -95.7129,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/a/a4/Flag_of_the_United_States.svg',
        legalType: 'Common Law',
        features: ['Relies heavily on judicial precedents','Strong protection of intellectual property','Highly litigious environment'],
        impact: ['High legal and compliance costs','Flexible contract structures','Strong consumer protection'],
        entry: 'Joint venture / Wholly-owned subsidiary'
    },
    {
        name: 'United Kingdom', lat: 51.5074, lon: -0.1278,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Flag_of_the_United_Kingdom_%281-2%29.svg/640px-Flag_of_the_United_Kingdom_%281-2%29.svg.png',
        legalType: 'Common Law',
        features: ['Decisions based on case law','Independent and reliable court system','Clear contract interpretations'],
        impact: ['High contract freedom','Predictable dispute resolution'],
        entry: 'Exporting / Licensing'
    },
    {
        name: 'Singapore', lat: 1.3521, lon: 103.8198,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/4/48/Flag_of_Singapore.svg',
        legalType: 'Common Law',
        features: ['Highly transparent legal processes','Strong anti-corruption policies','Efficient court judgments'],
        impact: ['Very business-friendly','Fast and reliable enforcement'],
        entry: 'Regional hub / Export'
    },
    {
        name: 'Canada', lat: 56.1304, lon: -106.3468,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/Flag_of_Canada.svg',
        legalType: 'Common Law',
        features: ['Fair judicial system','Balanced contract laws','High consumer protection'],
        impact: ['Low business risk','Smooth regulatory environment'],
        entry: 'Export / Franchise'
    },
    {
        name: 'Australia', lat: -25.2744, lon: 133.7751,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Flag_of_Australia.svg',
        legalType: 'Common Law',
        features: ['Clear and stable regulations','Strong enforcement procedures','Flexible contracts'],
        impact: ['Low corruption','High transparency'],
        entry: 'Export / Franchising'
    },
    {
        name: 'Japan', lat: 36.2048, lon: 138.2529,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/9/9e/Flag_of_Japan.svg',
        legalType: 'Civil Law',
        features: ['Strict codified laws','Bureaucratic structure','Predictable court rulings'],
        impact: ['High compliance requirements','Formal contract procedures'],
        entry: 'Joint venture'
    },
    {
        name: 'Germany', lat: 51.1657, lon: 10.4515,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Flag_of_Germany.svg',
        legalType: 'Civil Law',
        features: ['Strong legal codes','Efficient judiciary','Detailed contract regulations'],
        impact: ['High compliance costs','Very predictable enforcement'],
        entry: 'Licensing / Export'
    },
    {
        name: 'France', lat: 46.6034, lon: 1.8883,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/c/c3/Flag_of_France.svg',
        legalType: 'Civil Law',
        features: ['Statutory-based decision-making','Strict labour laws','Active administrative courts'],
        impact: ['Difficult labour flexibility','Strong consumer protection'],
        entry: 'Export / Strategic partnership'
    },
    {
        name: 'Brazil', lat: -14.2350, lon: -51.9253,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Flag_of_Brazil.svg',
        legalType: 'Civil Law',
        features: ['Complex legal and tax codes','Slow judicial processes','High bureaucratic requirements'],
        impact: ['Slower market entry','Unpredictable enforcement'],
        entry: 'Joint venture / Local partner'
    },
    {
        name: 'Saudi Arabia', lat: 23.8859, lon: 45.0792,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Flag_of_Saudi_Arabia.svg/640px-Flag_of_Saudi_Arabia.svg.png',
        legalType: 'Religious',
        features: ['Quran-based legal principles','Strict product and cultural restrictions','Interest (riba) prohibited'],
        impact: ['Mandatory halal compliance','Restricted industries (alcohol, entertainment, pork)'],
        entry: 'Local partnership'
    },
    {
        name: 'Malaysia', lat: 4.2105, lon: 101.9758,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Flagge_Malaysia.jpg/640px-Flagge_Malaysia.jpg',
        legalType: 'Hybrid',
        features: ['Strong statutory system','Dual legal system','Moderate bureaucracy'],
        impact: ['Halal requirements for food sector','Stable enforcement'],
        entry: 'Export / Licensing'
    },
    {
        name: 'Indonesia', lat: -0.7893, lon: 113.9213,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Flag_of_Indonesia.svg',
        legalType: 'Hybrid',
        features: ['Many administrative approvals','Regional regulatory differences','Slow enforcement'],
        impact: ['Long licensing processes','High compliance costs'],
        entry: 'Joint venture / Distributor'
    },
    {
        name: 'China', lat: 35.8617, lon: 104.1954,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Flag_of_the_People%27s_Republic_of_China.svg/640px-Flag_of_the_People%27s_Republic_of_China.svg.png',
        legalType: 'Hybrid',
        features: ['Strong government control','Foreign company restrictions','Administrative approvals required'],
        impact: ['High political and regulatory risk','IP risks'],
        entry: 'Joint venture'
    },
    {
        name: 'South Korea', lat: 35.9078, lon: 127.7669,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/0/0f/Flag_of_South_Korea.png',
        legalType: 'Civil Law',
        features: ['Strong governance','Clear legal codes','Efficient courts'],
        impact: ['High compliance demand','Strong consumer rights'],
        entry: 'Licensing / Export'
    },
    {
        name: 'India', lat: 20.5937, lon: 78.9629,
        flag: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Flag_of_India.svg',
        legalType: 'Hybrid',
        features: ['Case-law based courts','Heavy paperwork and permits','Slow judicial system'],
        impact: ['Licensing delays','High administrative burden'],
        entry: 'Partnership / Joint venture'
    }
];

// Add markers
countries.forEach(c => {
    const icon = L.icon({ iconUrl: c.flag, iconSize:[65,45], iconAnchor:[35,25] });
    L.marker([c.lat, c.lon], {icon: icon}).addTo(map)
     .on('click', () => onCountryClick(c.name, c.legalType, c.features, c.impact, c.entry, c.flag));
});