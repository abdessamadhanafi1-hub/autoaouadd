(function () {
  const IMG = '/images/';
  const VEHICLES = {
    duster: {
      marque: 'Dacia', modele: 'Duster', titre: 'Dacia Duster', sousTitre: 'Modèle 2023',
      annee: '2023', prix: '192 000', carburant: 'Diesel', boite: 'Manuelle', km: '41 000 km',
      badge: 'En Vedette', badgeColor: '#dc2626',
      images: ['56e78e11-e58b-451a-a5b0-0ab18e5da09a.png','duster-01.jpg','duster-02.jpg','duster-03.jpg','duster-04.jpg','duster-05.jpg','duster-06.jpg','duster-07.jpg','duster-08.jpg'],
      description: "Le Dacia Duster allie robustesse et polyvalence. Idéal pour la ville comme pour les routes marocaines, ce SUV diesel manuel offre un excellent rapport qualité-prix, un grand coffre et une consommation maîtrisée.",
      specs: { 'Carrosserie':'SUV','Carburant':'Diesel','Transmission':'Manuelle','Cylindrée':'1.5 dCi','Puissance fiscale':'6 CV','Kilométrage':'41 000 km','Année':'2023','Portes':'5','Places':'5','Couleur':'Bleu','Consommation':'5,3 L/100 km','État':'Excellent','Garantie':'Disponible' }
    },
    megane: {
      marque: 'Renault', modele: 'Megane', titre: 'Renault Megane', sousTitre: 'Modèles 2021 & 2022',
      annee: '2021-2022', prix: '190 000', carburant: 'Diesel', boite: 'Manuelle', km: '115 000 km (2021) / 46 000 km (2022)',
      badge: '', badgeColor: '#dc2626',
      images: ['39a1d448-032e-4dc3-b085-735ddd733eb6.jpg','megane-01.jpg','megane-02.jpg','megane-03.jpg','megane-04.jpg','megane-05.jpg','megane-06.jpg','megane-07.jpg','megane-08.jpg','megane-09.jpg','megane-10.jpg','megane-11.jpg','megane-12.jpg','megane-13.jpg','megane-14.jpg','megane-15.jpg','megane-16.jpg'],
      description: "Berline élégante et confortable, la Renault Megane offre une conduite dynamique et un habitacle spacieux. Disponible en modèles 2021 et 2022, diesel avec boîte manuelle.",
      specs: { 'Carrosserie':'Berline','Carburant':'Diesel','Transmission':'Manuelle','Cylindrée':'1.5 dCi','Puissance fiscale':'6 CV','Kilométrage':'115 000 km (2021) / 46 000 km (2022)','Année':'2021 & 2022','Portes':'5','Places':'5','Couleur':'Gris','Consommation':'6,0 L/100 km','État':'Excellent','Garantie':'Disponible' }
    },
    evoque: {
      marque: 'Range Rover', modele: 'Sport', titre: 'Range Rover Sport', sousTitre: 'Modèle 2019',
      annee: '2019', prix: '348 000', carburant: 'Diesel', boite: 'Automatique', km: '145 000 km',
      badge: 'Offre Spéciale', badgeColor: '#ef4444',
      images: ['38e76d7a-5603-454d-8ffa-f02ea48e3bc5.jpg','evoque-01.jpg','evoque-02.jpg','evoque-03.jpg','evoque-04.jpg','evoque-05.jpg','evoque-06.jpg','evoque-07.jpg','evoque-08.jpg','evoque-09.jpg'],
      description: "SUV premium par excellence, le Range Rover Sport conjugue luxe, performance et présence sur la route. Finitions haut de gamme et transmission intégrale.",
      specs: { 'Carrosserie':'SUV Premium','Carburant':'Diesel','Transmission':'Automatique','Cylindrée':'2.0 D200','Puissance fiscale':'12 CV','Transmission intégrale':'4x4','Kilométrage':'145 000 km','Année':'2019','Portes':'5','Places':'5','Couleur':'Gris Argent','Consommation':'8,0 L/100 km','État':'Excellent','Garantie':'Disponible' }
    },
    q3: {
      marque: 'Audi', modele: 'Q3', titre: 'Audi Q3', sousTitre: 'Modèle 2019',
      annee: '2019', prix: '274 000', carburant: 'Diesel', boite: 'Automatique', km: '103 000 km',
      badge: 'En Vedette', badgeColor: '#dc2626',
      images: ['4274a0ed-1491-4ddd-be1b-108c57868bc3.jpg','q3-01.jpg','q3-02.jpg','q3-03.jpg','q3-04.jpg','q3-05.jpg','q3-06.jpg','q3-07.jpg','q3-08.jpg','q3-09.jpg','q3-10.jpg'],
      description: "SUV compact premium allemand, l'Audi Q3 séduit par sa qualité de fabrication, son cockpit numérique et son comportement routier raffiné. Diesel automatique.",
      specs: { 'Carrosserie':'SUV Premium','Carburant':'Diesel','Transmission':'Automatique','Cylindrée':'2.0 TDI','Puissance fiscale':'8 CV','Kilométrage':'103 000 km','Année':'2019','Portes':'5','Places':'5','Couleur':'Gris','Consommation':'6,5 L/100 km','État':'Excellent','Garantie':'Disponible' }
    },
    focus: {
      marque: 'Ford', modele: 'Focus', titre: 'Ford Focus', sousTitre: 'Modèle 2021',
      annee: '2021', prix: '172 000', carburant: 'Diesel', boite: 'Manuelle', km: '112 000 km',
      badge: '', badgeColor: '#dc2626',
      images: ['3be15352-5fcb-4aee-97bf-af1924ca9250.jpg','focus-01.jpg','focus-02.jpg','focus-03.jpg','focus-04.jpg','focus-05.jpg','focus-06.jpg'],
      description: "Compacte polyvalente et fiable, la Ford Focus offre un excellent comportement routier et un habitacle confortable. Motorisation diesel sobre avec boîte manuelle, idéale au quotidien comme sur route.",
      specs: { 'Carrosserie':'Compacte','Carburant':'Diesel','Transmission':'Manuelle','Cylindrée':'1.5 TDCi','Puissance fiscale':'6 CV','Kilométrage':'112 000 km','Année':'2021','Portes':'5','Places':'5','Couleur':'Gris Argent','Consommation':'5,5 L/100 km','État':'Très bon','Garantie':'Disponible' }
    },
    kuga: {
      marque: 'Ford', modele: 'Kuga', titre: 'Ford Kuga', sousTitre: 'Modèle 2021',
      annee: '2021', prix: '172 000', carburant: 'Diesel', boite: 'Manuelle', km: '112 000 km',
      badge: '', badgeColor: '#dc2626',
      images: ['kuga-01.jpg','kuga-02.jpg','kuga-03.jpg','kuga-04.jpg','kuga-05.jpg'],
      description: "SUV compact moderne et polyvalent, le Ford Kuga séduit par son design dynamique, son habitacle spacieux et ses équipements technologiques avancés. Motorisation diesel sobre avec boîte manuelle.",
      specs: { 'Carrosserie':'SUV','Carburant':'Diesel','Transmission':'Manuelle','Cylindrée':'1.5 EcoBlue','Puissance fiscale':'6 CV','Kilométrage':'112 000 km','Année':'2021','Portes':'5','Places':'5','Couleur':'Noir','Consommation':'5,8 L/100 km','État':'Très bon','Garantie':'Disponible' }
    },
    tucson: {
      marque: 'Hyundai', modele: 'Tucson', titre: 'Hyundai Tucson', sousTitre: 'Modèle 2020',
      annee: '2020', prix: '245 000', carburant: 'Diesel', boite: 'Manuelle', km: '124 000 km',
      badge: 'En Vedette', badgeColor: '#dc2626',
      images: ['90cf911b-9d4f-4d31-a96e-54ea7160fd7a.jpg','tucson-01.jpg','tucson-02.jpg','tucson-03.jpg','tucson-04.jpg','tucson-05.jpg','tucson-06.jpg','tucson-07.jpg','tucson-08.jpg','tucson-09.jpg','tucson-10.jpg','tucson-11.jpg','tucson-12.jpg','tucson-13.jpg','tucson-14.jpg','tucson-15.jpg','tucson-16.jpg'],
      description: "SUV spacieux et moderne, le Hyundai Tucson conjugue confort, technologie et fiabilité. Motorisation diesel manuelle, idéale pour la famille et les longs trajets.",
      specs: { 'Carrosserie':'SUV','Carburant':'Diesel','Transmission':'Manuelle','Cylindrée':'1.6 CRDi','Puissance fiscale':'6 CV','Kilométrage':'124 000 km','Année':'2020','Portes':'5','Places':'5','Couleur':'Gris','Consommation':'5,8 L/100 km','État':'Excellent','Garantie':'Disponible' }
    },
    accent: {
      marque: 'Hyundai', modele: 'Accent', titre: 'Hyundai Accent', sousTitre: 'Modèle 2022',
      annee: '2022', prix: '160 000', carburant: 'Diesel', boite: 'Manuelle', km: '78 000 km',
      badge: '', badgeColor: '#dc2626',
      images: ['86cd121a-9b41-4ee2-a1e9-c8e0046e71ee.jpg','accent-01.jpg','accent-02.jpg','accent-03.jpg','accent-04.jpg','accent-05.jpg','accent-06.jpg','accent-07.jpg','accent-08.jpg','accent-09.jpg'],
      description: "Berline compacte économique et fiable, la Hyundai Accent offre un grand coffre et une consommation maîtrisée. Parfaite pour la ville comme pour les déplacements quotidiens.",
      specs: { 'Carrosserie':'Berline','Carburant':'Diesel','Transmission':'Manuelle','Cylindrée':'1.4 MPI','Puissance fiscale':'6 CV','Kilométrage':'78 000 km','Année':'2022','Portes':'4','Places':'5','Couleur':'Blanc','Consommation':'6,0 L/100 km','État':'Très bon','Garantie':'Disponible' }
    },
    p2008: {
      marque: 'Peugeot', modele: '2008', titre: 'Peugeot 2008', sousTitre: 'Modèle 2023',
      annee: '2023', prix: '235 000', carburant: 'Diesel', boite: 'Manuelle', km: '70 000 km',
      badge: 'Nouvelle Arrivée', badgeColor: '#111111',
      images: ['p2008-main.jpg','53182ea3-d5db-418f-abba-b3d47bb67028.jpg','p2008-01.jpg','p2008-02.jpg','p2008-03.jpg','p2008-04.jpg','p2008-05.jpg','p2008-06.jpg','p2008-07.jpg'],
      description: "SUV urbain au design audacieux, le Peugeot 2008 séduit par son i-Cockpit moderne, son confort et sa faible consommation. Motorisation diesel manuelle, faible kilométrage.",
      specs: { 'Carrosserie':'SUV','Carburant':'Diesel','Transmission':'Manuelle','Cylindrée':'1.5 BlueHDi','Puissance fiscale':'6 CV','Kilométrage':'70 000 km','Année':'2023','Portes':'5','Places':'5','Couleur':'Bleu','Consommation':'4,5 L/100 km','État':'Excellent','Garantie':'Disponible' }
    },
    glc: {
      marque: 'Mercedes', modele: 'GLC 220d', titre: 'Mercedes GLC 220d', sousTitre: 'Modèle 2019',
      annee: '2019', prix: '345 000', carburant: 'Diesel', boite: 'Manuelle', km: '118 000 km',
      badge: 'Offre Spéciale', badgeColor: '#ef4444',
      images: ['743c5f15-bc25-4e89-8ec4-c197b7e9c29a.jpg','glc-01.jpg','glc-02.jpg','glc-03.jpg','glc-04.jpg','glc-05.jpg','glc-06.jpg','glc-07.jpg','glc-08.jpg','glc-09.jpg'],
      description: "SUV premium allemand, le Mercedes-Benz GLC 220d allie luxe, raffinement et performance. Finitions haut de gamme et conduite raffinée.",
      specs: { 'Carrosserie':'SUV Premium','Carburant':'Diesel','Transmission':'Manuelle','Cylindrée':'2.0 220d','Puissance fiscale':'9 CV','Kilométrage':'118 000 km','Année':'2019','Portes':'5','Places':'5','Couleur':'Gris Argent','Consommation':'6,2 L/100 km','État':'Excellent','Garantie':'Disponible' }
    }
  };

  const GROUPS = [
    {
      titre: 'Motorisation & Performance',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      keys: ['Carburant','Transmission','Boîte','Cylindrée','Puissance fiscale','Consommation','Transmission intégrale']
    },
    {
      titre: 'Carrosserie & Dimensions',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 13l2-5a2 2 0 011.9-1.4h10.2A2 2 0 0119 8l2 5m-18 0h18m-18 0v4a1 1 0 001 1h1a1 1 0 001-1v-1h10v1a1 1 0 001 1h1a1 1 0 001-1v-4M7 16h.01M17 16h.01"/>',
      keys: ['Carrosserie','Portes','Places','Couleur']
    },
    {
      titre: 'Historique & État',
      icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      keys: ['Année','Kilométrage','État','Garantie']
    }
  ];

  function getId() {
    const fromBody = (document.body.dataset.vehicle || '').toLowerCase();
    if (fromBody) return fromBody;
    const p = new URLSearchParams(window.location.search);
    return (p.get('id') || '').toLowerCase();
  }

  // Gabarit injecté dans les pages "légères" qui contiennent uniquement <div id="vehicle-root">.
  const TEMPLATE = `
  <nav class="bg-[#111111] sticky top-0 z-50 shadow-lg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <a href="/" class="flex items-center gap-3">
          <img src="/images/51612a7d-84cc-4c85-be1d-414e3c3d691a.png" alt="Auto Aouad" class="h-12 w-auto">
          <span class="text-white font-bold text-xl sm:text-2xl tracking-tight">Auto Aouad</span>
        </a>
        <div class="flex items-center gap-3">
          <a href="/#inventory" class="hidden sm:inline-flex text-white/90 hover:text-white font-medium transition-colors">Inventaire</a>
          <a href="https://wa.me/212661305910" target="_blank" rel="noopener" class="btn-whatsapp inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold px-4 py-2.5 rounded-full text-sm">
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path></svg>
            <span class="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  </nav>

  <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
    <a href="/" class="back-home inline-flex items-center gap-2 text-sm font-bold text-white bg-red-600 px-5 py-2.5 rounded-lg shadow-md mb-6">
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
      Retour à l'accueil
    </a>
    <nav class="flex items-center gap-2 text-sm text-gray-500 mb-8">
      <a href="/" class="hover:text-red-600 transition-colors">Accueil</a>
      <span>/</span>
      <a href="/#inventory" class="hover:text-red-600 transition-colors">Inventaire</a>
      <span>/</span>
      <span id="crumb-name" class="text-gray-900 font-medium">Véhicule</span>
    </nav>

    <div id="not-found" class="hidden text-center py-24">
      <p class="text-2xl font-bold text-gray-900 mb-3">Véhicule introuvable</p>
      <p class="text-gray-600 mb-8">Ce véhicule n'existe pas ou n'est plus disponible.</p>
      <a href="/#inventory" class="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold">
        Retour à l'inventaire
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
      </a>
    </div>

    <div id="vehicle-content" class="hidden fade-in">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div class="lg:sticky lg:top-28 lg:self-start">
          <div class="relative bg-white rounded-2xl overflow-hidden shadow-lg group">
            <img id="main-image" src="" alt="" class="w-full h-72 sm:h-[28rem] object-cover cursor-zoom-in">
            <span id="img-counter" class="absolute top-3 right-3 bg-black/60 text-white text-xs font-semibold px-3 py-1.5 rounded-full">1 / 1</span>
            <button id="zoom-btn" type="button" aria-label="Agrandir la photo" class="gallery-nav absolute top-3 left-3 bg-white/80 text-gray-900 w-9 h-9 rounded-full flex items-center justify-center shadow">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M11 8v6m-3-3h6m4 0a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </button>
            <button id="prev-btn" type="button" aria-label="Photo précédente" class="gallery-nav absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 text-gray-900 w-11 h-11 rounded-full flex items-center justify-center shadow">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
            </button>
            <button id="next-btn" type="button" aria-label="Photo suivante" class="gallery-nav absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 text-gray-900 w-11 h-11 rounded-full flex items-center justify-center shadow">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
            </button>
          </div>
          <div class="flex items-center justify-between mt-5 mb-3">
            <h3 class="text-xs font-bold uppercase tracking-widest text-gray-500">Galerie photos</h3>
            <span class="text-xs text-gray-400 font-medium">Cliquez pour agrandir</span>
          </div>
          <div id="thumbs" class="grid grid-cols-4 gap-3"></div>
          <p class="text-xs text-gray-400 mt-4 flex items-start gap-1.5 leading-relaxed">
            <svg class="w-4 h-4 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span>Photos à titre indicatif — contactez-nous pour les photos réelles et une visite.</span>
          </p>
        </div>

        <div>
          <div class="flex items-center gap-3 mb-3 flex-wrap">
            <span id="badge" class="hidden text-xs font-bold px-3 py-1 rounded-full text-white"></span>
            <span id="carburant-tag" class="bg-gray-100 text-gray-700 text-xs font-semibold px-3 py-1 rounded-full"></span>
          </div>
          <h1 id="title" class="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2"></h1>
          <p id="subtitle" class="text-gray-500 text-lg mb-5"></p>
          <p class="mb-6"><span id="price" class="text-red-600 font-extrabold text-3xl"></span> <span class="text-gray-500 font-semibold">MAD</span></p>

          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
            <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center hover:border-red-200 hover:shadow-md transition-all">
              <div class="w-11 h-11 mx-auto mb-2.5 rounded-full bg-red-50 flex items-center justify-center">
                <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              </div>
              <p class="text-[11px] text-gray-400 uppercase tracking-wider font-semibold mb-1">Année</p>
              <p id="q-annee" class="font-extrabold text-gray-900 text-sm"></p>
            </div>
            <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center hover:border-red-200 hover:shadow-md transition-all">
              <div class="w-11 h-11 mx-auto mb-2.5 rounded-full bg-red-50 flex items-center justify-center">
                <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <p class="text-[11px] text-gray-400 uppercase tracking-wider font-semibold mb-1">Kilométrage</p>
              <p id="q-km" class="font-extrabold text-gray-900 text-sm"></p>
            </div>
            <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center hover:border-red-200 hover:shadow-md transition-all">
              <div class="w-11 h-11 mx-auto mb-2.5 rounded-full bg-red-50 flex items-center justify-center">
                <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
              </div>
              <p class="text-[11px] text-gray-400 uppercase tracking-wider font-semibold mb-1">Boîte</p>
              <p id="q-boite" class="font-extrabold text-gray-900 text-sm"></p>
            </div>
            <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center hover:border-red-200 hover:shadow-md transition-all">
              <div class="w-11 h-11 mx-auto mb-2.5 rounded-full bg-red-50 flex items-center justify-center">
                <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 13h2l1-2 3 6 3-10 2 6h2m3 0h1"></path></svg>
              </div>
              <p class="text-[11px] text-gray-400 uppercase tracking-wider font-semibold mb-1">Carburant</p>
              <p id="q-carburant" class="font-extrabold text-gray-900 text-sm"></p>
            </div>
            <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center hover:border-red-200 hover:shadow-md transition-all">
              <div class="w-11 h-11 mx-auto mb-2.5 rounded-full bg-red-50 flex items-center justify-center">
                <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h4l2 6 4-12 2 6h6"></path></svg>
              </div>
              <p class="text-[11px] text-gray-400 uppercase tracking-wider font-semibold mb-1">Puissance</p>
              <p id="q-puissance" class="font-extrabold text-gray-900 text-sm"></p>
            </div>
          </div>

          <p id="description" class="text-gray-600 leading-relaxed mb-6"></p>
          <div id="highlights" class="flex flex-wrap gap-2 mb-8"></div>

          <p class="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Réserver sur WhatsApp</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
            <a id="cta-whatsapp" href="#" target="_blank" rel="noopener" class="cta-pop inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-4 py-4 rounded-xl">
              <svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path></svg>
              WhatsApp&nbsp;·&nbsp;0661305910
            </a>
            <a id="cta-whatsapp-2" href="#" target="_blank" rel="noopener" class="cta-pop inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold px-4 py-4 rounded-xl">
              <svg class="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"></path></svg>
              WhatsApp&nbsp;·&nbsp;0659367423
            </a>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a href="tel:+212661305910" class="cta-pop inline-flex items-center justify-center gap-2 border-2 border-gray-900 text-gray-900 font-bold px-4 py-4 rounded-xl hover:bg-gray-900 hover:text-white">
              <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              Appeler&nbsp;·&nbsp;0661305910
            </a>
            <a href="tel:+212659367423" class="cta-pop inline-flex items-center justify-center gap-2 border-2 border-gray-900 text-gray-900 font-bold px-4 py-4 rounded-xl hover:bg-gray-900 hover:text-white">
              <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
              Appeler&nbsp;·&nbsp;0659367423
            </a>
          </div>
        </div>
      </div>

      <div class="hidden" id="fiche">
        <div id="spec-groups"></div>
      </div>

      <div class="mt-14 text-center">
        <a href="/#inventory" class="inline-flex items-center gap-2 text-gray-600 hover:text-red-600 font-semibold transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16l-4-4m0 0l4-4m-4 4h18"></path></svg>
          Retour à tous les véhicules
        </a>
      </div>
    </div>
  </main>

  <div id="lightbox" class="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center opacity-0 pointer-events-none p-4">
    <button id="lb-close" type="button" aria-label="Fermer" class="absolute top-4 right-4 text-white/80 hover:text-white w-12 h-12 flex items-center justify-center">
      <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
    </button>
    <button id="lb-prev" type="button" aria-label="Précédent" class="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white w-12 h-12 flex items-center justify-center">
      <svg class="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
    </button>
    <button id="lb-next" type="button" aria-label="Suivant" class="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 text-white/80 hover:text-white w-12 h-12 flex items-center justify-center">
      <svg class="w-9 h-9" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path></svg>
    </button>
    <figure class="max-w-5xl w-full text-center">
      <img id="lb-image" src="" alt="" class="max-h-[80vh] w-auto mx-auto rounded-lg object-contain">
      <figcaption class="text-white/70 text-sm mt-4"><span id="lb-counter">1 / 1</span></figcaption>
    </figure>
  </div>

  <footer class="bg-[#111111] text-white py-10 mt-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p class="text-white/60 text-sm">© 2024 Auto Aouad. Tous droits réservés.</p>
      <div class="flex items-center gap-4 text-white/70 text-sm">
        <a href="tel:+212661305910" class="hover:text-red-500 transition-colors">0661305910</a>
        <span class="text-white/30">|</span>
        <a href="mailto:aouad886@gmail.com" class="hover:text-red-500 transition-colors">aouad886@gmail.com</a>
      </div>
    </div>
  </footer>`;

  const root = document.getElementById('vehicle-root');
  if (root && !root.children.length) root.innerHTML = TEMPLATE;

  const reqId = getId();
  // Si aucun id n'est fourni (ex: aperçu de la page générique), on affiche un véhicule par défaut.
  // Si un id est fourni mais invalide, on affiche "introuvable".
  const v = VEHICLES[reqId] || (reqId ? null : VEHICLES[Object.keys(VEHICLES)[0]]);
  const content = document.getElementById('vehicle-content');
  const notFound = document.getElementById('not-found');

  if (!v) {
    notFound.classList.remove('hidden');
    return;
  }

  content.classList.remove('hidden');
  document.title = v.titre + ' | Auto Aouad';
  document.getElementById('crumb-name').textContent = v.titre;
  document.getElementById('title').textContent = v.titre;
  document.getElementById('subtitle').textContent = v.sousTitre;
  document.getElementById('price').textContent = v.prix;
  document.getElementById('q-annee').textContent = v.annee;
  document.getElementById('q-km').textContent = v.km;
  document.getElementById('q-boite').textContent = v.boite;
  document.getElementById('q-carburant').textContent = v.carburant;
  document.getElementById('q-puissance').textContent = (v.specs && v.specs['Puissance fiscale']) || '—';
  document.getElementById('carburant-tag').textContent = v.carburant;
  document.getElementById('description').textContent = v.description;

  const badge = document.getElementById('badge');
  if (v.badge) {
    badge.textContent = v.badge;
    badge.style.background = v.badgeColor;
    badge.classList.remove('hidden');
  }

  // Points forts
  const highlightKeys = ['État','Transmission intégrale','Garantie'];
  const hWrap = document.getElementById('highlights');
  highlightKeys.forEach(k => {
    if (v.specs[k]) {
      const chip = document.createElement('span');
      chip.className = 'inline-flex items-center gap-1.5 bg-red-50 text-red-700 text-sm font-semibold px-3 py-1.5 rounded-lg';
      chip.innerHTML = '<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>' +
        '<span>' + (k === 'État' ? 'État ' + v.specs[k] : k === 'Garantie' ? 'Garantie ' + v.specs[k].toLowerCase() : k + ' : ' + v.specs[k]) + '</span>';
      hWrap.appendChild(chip);
    }
  });

  /* ---------- Galerie avancée + Lightbox ---------- */
  const mainImg = document.getElementById('main-image');
  const counter = document.getElementById('img-counter');
  const thumbs = document.getElementById('thumbs');
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lb-image');
  const lbCounter = document.getElementById('lb-counter');
  let current = 0;
  let imgToken = 0;
  const total = v.images.length;

  function setImage(i) {
    current = (i + total) % total;
    const src = IMG + v.images[current];
    counter.textContent = (current + 1) + ' / ' + total;
    thumbs.querySelectorAll('.thumb-wrap').forEach((el, idx) => el.classList.toggle('is-active', idx === current));
    if (lightbox.classList.contains('is-open')) {
      lbImage.src = src;
      lbCounter.textContent = (current + 1) + ' / ' + total;
    }
    // Fondu rapide qui ne bloque jamais l'affichage : l'image reste bien visible pendant la transition.
    mainImg.style.opacity = '0.7';
    mainImg.onload = () => { mainImg.style.opacity = '1'; };
    mainImg.onerror = () => { mainImg.style.opacity = '1'; };
    mainImg.src = src;
    // Si l'image est déjà en cache, on l'affiche immédiatement à pleine opacité.
    if (mainImg.complete) mainImg.style.opacity = '1';
  }

  mainImg.alt = v.titre;

  if (total === 0) {
    // Aucune photo réelle disponible : on affiche un état d'attente propre.
    const imgBox = mainImg.parentElement;
    imgBox.innerHTML = '<div class="w-full h-72 sm:h-[28rem] flex flex-col items-center justify-center text-center bg-gray-100 px-6">' +
      '<svg class="w-12 h-12 text-gray-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>' +
      '<p class="font-bold text-gray-700">Photos bient&ocirc;t disponibles</p>' +
      '<p class="text-sm text-gray-500 mt-1 max-w-xs">Contactez-nous sur WhatsApp pour recevoir les photos r&eacute;elles de ce v&eacute;hicule.</p></div>';
    thumbs.style.display = 'none';
    const galHeader = thumbs.previousElementSibling;
    if (galHeader) galHeader.style.display = 'none';
  } else {
  v.images.forEach((src, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'thumb-wrap' + (i === 0 ? ' is-active' : '');
    const t = document.createElement('img');
    t.src = IMG + src;
    t.alt = v.titre + ' photo ' + (i + 1);
    t.className = 'w-full h-16 sm:h-20 object-cover bg-white';
    wrap.appendChild(t);
    wrap.addEventListener('click', () => setImage(i));
    thumbs.appendChild(wrap);
  });
  setImage(0);

  // Single image: hide nav arrows
  if (total <= 1) {
    document.getElementById('prev-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'none';
  }

  document.getElementById('prev-btn').addEventListener('click', () => setImage(current - 1));
  document.getElementById('next-btn').addEventListener('click', () => setImage(current + 1));

  // Lightbox controls
  function openLightbox() {
    lbImage.src = IMG + v.images[current];
    lbCounter.textContent = (current + 1) + ' / ' + total;
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }
  let swiped = false;
  mainImg.addEventListener('click', () => { if (!swiped) openLightbox(); });
  document.getElementById('zoom-btn').addEventListener('click', openLightbox);
  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', () => setImage(current - 1));
  document.getElementById('lb-next').addEventListener('click', () => setImage(current + 1));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
    else if (e.key === 'ArrowLeft') setImage(current - 1);
    else if (e.key === 'ArrowRight') setImage(current + 1);
  });

  /* ---------- Support du balayage tactile (swipe gauche/droite) ---------- */
  function attachSwipe(el) {
    let startX = 0, startY = 0, startT = 0, tracking = false;
    el.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) { tracking = false; return; }
      const t = e.touches[0];
      startX = t.clientX; startY = t.clientY; startT = Date.now();
      tracking = true;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (!tracking) return;
      tracking = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      const dt = Date.now() - startT;
      // Balayage horizontal franc : ni un simple tap, ni un scroll vertical.
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5 && dt < 800) {
        if (dx < 0) setImage(current + 1); else setImage(current - 1);
        // Empêche le tap de fin de balayage d'ouvrir la visionneuse.
        swiped = true;
        setTimeout(() => { swiped = false; }, 400);
      }
    }, { passive: true });
  }

  if (total > 1) {
    attachSwipe(mainImg);
    attachSwipe(lightbox);
  }
  }

  /* ---------- Fiche technique groupée ---------- */
  const groupsWrap = document.getElementById('spec-groups');
  const used = new Set();

  function buildCard(titre, icon, rows) {
    const card = document.createElement('div');
    card.className = 'spec-card bg-white rounded-2xl shadow-md hover:shadow-xl border border-gray-100 overflow-hidden';
    let html = '<div class="flex items-center gap-3 px-5 py-4 bg-[#111111]">' +
      '<span class="w-9 h-9 rounded-lg bg-red-600/15 flex items-center justify-center">' +
      '<svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">' + icon + '</svg></span>' +
      '<h3 class="font-bold text-white">' + titre + '</h3></div><div class="px-1">';
    rows.forEach(k => {
      html += '<div class="spec-row flex items-center justify-between gap-4 px-4 py-3 border-b border-gray-100 last:border-0 rounded-lg hover:bg-red-50/40 transition-colors">' +
        '<span class="text-gray-500 font-medium text-sm">' + k + '</span>' +
        '<span class="text-gray-900 font-bold text-sm text-right">' + v.specs[k] + '</span></div>';
    });
    html += '</div>';
    card.innerHTML = html;
    groupsWrap.appendChild(card);
  }

  GROUPS.forEach(g => {
    const rows = g.keys.filter(k => v.specs[k] != null);
    if (!rows.length) return;
    rows.forEach(k => used.add(k));
    buildCard(g.titre, g.icon, rows);
  });
  // Autres caractéristiques non classées
  const others = Object.keys(v.specs).filter(k => !used.has(k));
  if (others.length) {
    buildCard('Autres caractéristiques', '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>', others);
  }

  // CTA WhatsApp (deux numéros)
  const msg = encodeURIComponent("Bonjour Auto Aouad, je suis intéressé(e) par la " + v.titre + " (" + v.sousTitre + ") à " + v.prix + " MAD. Est-elle toujours disponible ?");
  document.getElementById('cta-whatsapp').href = 'https://wa.me/212661305910?text=' + msg;
  document.getElementById('cta-whatsapp-2').href = 'https://wa.me/212659367423?text=' + msg;
})();
