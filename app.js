// ══════════════════════════════════════════════════════════════════════════════
// TOP 50 MERKEN + MODELLEN
// ══════════════════════════════════════════════════════════════════════════════
const BRANDS = {
  'Alfa Romeo':['Giulia','Stelvio','Giulietta','MiTo','4C','Tonale','159','147'],
  'Audi':['A1','A3','A4','A5','A6','A7','A8','Q2','Q3','Q5','Q7','Q8','e-tron','e-tron GT','TT','RS3','RS4','RS5','RS6','RS7','S3','S4','S5'],
  'BMW':['1 Serie','2 Serie','3 Serie','4 Serie','5 Serie','6 Serie','7 Serie','8 Serie','X1','X2','X3','X4','X5','X6','X7','Z4','i3','i4','iX','iX3','M2','M3','M4','M5'],
  'Citroën':['C1','C3','C3 Aircross','C4','C4 Cactus','C5 Aircross','C5 X','Berlingo','SpaceTourer','ë-C4'],
  'Cupra':['Formentor','Born','Leon','Ateca','Tavascan'],
  'Dacia':['Sandero','Duster','Jogger','Spring','Logan'],
  'DS':['DS 3','DS 4','DS 7','DS 9'],
  'Ferrari':['F8 Tributo','Roma','Portofino','SF90','296 GTB','812','Purosangue'],
  'Fiat':['500','500X','500L','Panda','Tipo','Punto','500e','Doblo'],
  'Ford':['Fiesta','Focus','Mondeo','Kuga','Puma','EcoSport','Explorer','Mustang','Mustang Mach-E','Galaxy','S-Max','Transit','Ranger'],
  'Honda':['Civic','Jazz','HR-V','CR-V','e:Ny1','ZR-V','Accord','e'],
  'Hyundai':['i10','i20','i30','Tucson','Kona','IONIQ 5','IONIQ 6','Santa Fe','BAYON','Nexo','i20 N','i30 N'],
  'Jaguar':['F-Pace','E-Pace','I-Pace','XE','XF','F-Type'],
  'Jeep':['Renegade','Compass','Wrangler','Grand Cherokee','Avenger','Cherokee'],
  'Kia':['Picanto','Rio','Ceed','Sportage','Niro','EV6','EV9','Stonic','XCeed','Sorento','Stinger','ProCeed'],
  'Lamborghini':['Huracán','Urus','Revuelto'],
  'Land Rover':['Range Rover','Range Rover Sport','Range Rover Evoque','Range Rover Velar','Defender','Discovery','Discovery Sport'],
  'Lexus':['UX','NX','RX','ES','IS','LC','LS','LBX','RZ'],
  'Maserati':['Ghibli','Levante','Quattroporte','MC20','Grecale','GranTurismo'],
  'Mazda':['2','3','6','CX-3','CX-30','CX-5','CX-60','MX-5','MX-30'],
  'Mercedes':['A-Klasse','B-Klasse','C-Klasse','E-Klasse','S-Klasse','CLA','CLS','GLA','GLB','GLC','GLE','GLS','EQA','EQB','EQC','EQE','EQS','AMG GT','G-Klasse','V-Klasse','Vito'],
  'Mini':['Cooper','Countryman','Clubman','Cabrio','Electric','Paceman'],
  'Mitsubishi':['ASX','Eclipse Cross','Outlander','Space Star','L200'],
  'Nissan':['Micra','Juke','Qashqai','X-Trail','Leaf','Ariya','Navara','Note','370Z'],
  'Opel':['Corsa','Astra','Mokka','Crossland','Grandland','Insignia','Combo','Vivaro','Zafira'],
  'Peugeot':['108','208','308','408','508','2008','3008','5008','e-208','e-2008','Partner','Rifter','Traveller'],
  'Porsche':['911','Taycan','Cayenne','Macan','Panamera','718 Boxster','718 Cayman'],
  'Renault':['Clio','Captur','Mégane','Scénic','Kadjar','Arkana','Twingo','Kangoo','ZOE','Mégane E-Tech','Austral','Espace'],
  'Rolls-Royce':['Ghost','Phantom','Wraith','Dawn','Cullinan','Spectre'],
  'SEAT':['Ibiza','Leon','Arona','Ateca','Tarraco'],
  'Škoda':['Fabia','Scala','Octavia','Superb','Kamiq','Karoq','Kodiaq','Enyaq','Citigo'],
  'Smart':['ForTwo','ForFour','#1','#3'],
  'Subaru':['Impreza','XV','Forester','Outback','BRZ','Solterra','Levorg','WRX'],
  'Suzuki':['Swift','Ignis','Vitara','S-Cross','Jimny','Across','Baleno','SX4'],
  'Tesla':['Model 3','Model Y','Model S','Model X','Cybertruck'],
  'Toyota':['Yaris','Yaris Cross','Corolla','Camry','C-HR','RAV4','Highlander','Land Cruiser','Supra','GR86','bZ4X','Proace','Hilux','Aygo X','Prius'],
  'Volkswagen':['Polo','Golf','T-Roc','T-Cross','Tiguan','Touareg','Passat','Arteon','ID.3','ID.4','ID.5','ID.7','ID. Buzz','Caddy','Transporter','Up!','Taigo'],
  'Volvo':['XC40','XC60','XC90','S60','S90','V60','V90','C40','EX30','EX90'],
  'Alpine':['A110','A290'],
  'Aston Martin':['DB11','DBS','Vantage','DBX'],
  'Bentley':['Continental GT','Flying Spur','Bentayga'],
  'BYD':['Atto 3','Seal','Dolphin','Tang','Han'],
  'Chevrolet':['Camaro','Corvette','Spark','Trax','Silverado'],
  'Chrysler':['300C','Pacifica'],
  'Dodge':['Challenger','Charger','Durango','RAM 1500'],
  'Genesis':['G70','G80','GV60','GV70','GV80'],
  'MG':['ZS','MG4','MG5','Marvel R','HS'],
  'Polestar':['Polestar 2','Polestar 3','Polestar 4'],
  'SsangYong':['Tivoli','Korando','Rexton','Torres'],
  'Lynk & Co':['01']
};

// ══════════════════════════════════════════════════════════════════════════════
// DEMO DATA
// ══════════════════════════════════════════════════════════════════════════════
function dateFromNow(days) {
  const d = new Date(); d.setDate(d.getDate() + days); return d;
}
const CARS = [
  {
    id:1,kavelnummer:'WD-2026-0001',type:'SUV',merk:'BMW',model:'X3 xDrive20d',jaar:2020,km:52000,
    brandstof:'Diesel',transmissie:'Automaat',kleur:'Zwart metallic',apk:'2026-08-01',
    vermogen:'190 pk',cilinderinhoud:'1995 cc',co2:'142 g/km',gewicht:'1.835 kg',
    deuren:5,zitplaatsen:5,aandrijving:'4WD',emissienorm:'Euro 6d',
    aantalEigenaren:2,restBpm:2845,kenteken:'G-789-XZ',
    verkoperType:'particulier',verkoperTel:'',
    startbod:28500,huidigBod:31200,aantalBoden:8,reserveprijs:30000,views:347,
    einddatum:dateFromNow(2),
    beschrijving:'Prachtige BMW X3 in uitstekende staat. Volledig dealeronderhoud, trekhaak, panoramadak, leren bekleding en navigatie. Geen schade. Tweede eigenaar.\n\nExtras: panoramadak, verwarmde stoelen, adaptieve cruise control, LED-koplampen, elektrische achterklep, parkeersensoren rondom, 360° camera.',
    verkoper:'P. van der Berg',locatie:'Amsterdam',
    schadeTechnisch:'Geen',schadeExterieur:'Geen',schadeInterieur:'Geen',schadeBanden:'Alle banden 5mm+ profiel',
    schade:'Geen schade gemeld',tellerstand:'Logisch',terugroepactie:'Nee',
    fotos:['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80','https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80','https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80','https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80']
  },
  {
    id:2,kavelnummer:'WD-2026-0002',type:'Elektrisch',merk:'Tesla',model:'Model 3 Long Range',jaar:2022,km:31000,
    brandstof:'Elektrisch',transmissie:'Automaat',kleur:'Wit',apk:'2027-03-15',
    vermogen:'351 pk',cilinderinhoud:'-',co2:'0 g/km',gewicht:'1.847 kg',
    deuren:4,zitplaatsen:5,aandrijving:'AWD',emissienorm:'Emissievrij',
    aantalEigenaren:1,restBpm:0,kenteken:'R-234-AB',
    verkoperType:'particulier',verkoperTel:'',
    startbod:36000,huidigBod:39500,aantalBoden:14,reserveprijs:38000,views:892,
    einddatum:dateFromNow(1),
    beschrijving:'Tesla Model 3 Long Range AWD in vlekkeloze staat. Alle software-updates, Autopilot, Premium interieur. Thuislader inbegrepen.\n\nRijbereik 560 km WLTP. Supercharger-netwerk beschikbaar. Nieuw setje winterbanden op velgen inbegrepen.',
    verkoper:'M. Jansen',locatie:'Utrecht',
    schadeTechnisch:'Geen',schadeExterieur:'Geen',schadeInterieur:'Geen',schadeBanden:'Nieuw setje winterbanden inbegrepen',
    schade:'Geen schade gemeld',tellerstand:'Logisch',terugroepactie:'Nee',
    fotos:['https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80','https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?w=800&q=80','https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80','https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80']
  },
  {
    id:3,kavelnummer:'WD-2026-0003',type:'Sedan',merk:'Mercedes',model:'C220d AMG Line',jaar:2019,km:78000,
    brandstof:'Diesel',transmissie:'Automaat',kleur:'Zilver',apk:'2025-11-20',
    vermogen:'194 pk',cilinderinhoud:'1950 cc',co2:'115 g/km',gewicht:'1.640 kg',
    deuren:4,zitplaatsen:5,aandrijving:'Achterwiel',emissienorm:'Euro 6d',
    aantalEigenaren:3,restBpm:1420,kenteken:'H-567-CD',
    verkoperType:'zakelijk',verkoperTel:'0612345678',
    startbod:22000,huidigBod:24100,aantalBoden:5,reserveprijs:23000,views:215,
    einddatum:dateFromNow(4),
    beschrijving:'Mercedes C220d AMG-Line met volledig onderhoudsboekje. Burmester audio, 360° camera, sfeerverlichting, verwarmde stoelen.\n\nKleine krasjes op achterbumper (zie foto\'s). Banden recent vervangen. Distributieketting — geen vervanging nodig.',
    verkoper:'AutoCenter Rotterdam',locatie:'Rotterdam',
    schadeTechnisch:'Geen',schadeExterieur:'Lichte krasjes achterbumper',schadeInterieur:'Geen',schadeBanden:'Recent vervangen, 6mm profiel',
    schade:'Lichte gebruiksschade (krasjes bumper)',tellerstand:'Logisch',terugroepactie:'Nee',
    fotos:['https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80','https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80','https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80','https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&q=80']
  },
  {
    id:4,kavelnummer:'WD-2026-0004',type:'Cabrio',merk:'Porsche',model:'911 Carrera 4S Cabriolet',jaar:2018,km:41000,
    brandstof:'Benzine',transmissie:'Automaat',kleur:'Guards Red',apk:'2026-06-30',
    vermogen:'420 pk',cilinderinhoud:'2981 cc',co2:'208 g/km',gewicht:'1.590 kg',
    deuren:2,zitplaatsen:4,aandrijving:'4WD',emissienorm:'Euro 6',
    aantalEigenaren:1,restBpm:8920,kenteken:'N-012-EF',
    verkoperType:'particulier',verkoperTel:'',
    startbod:95000,huidigBod:103000,aantalBoden:22,reserveprijs:98000,views:1843,
    einddatum:dateFromNow(3),
    beschrijving:'Zeldzame kans — Porsche 911 (991.2) Carrera 4S Cabriolet in iconisch Guards Red. PASM, Sport Chrono, Bose, luchtvering. Volledig Porsche dealer onderhoud.\n\n0-100 in 3,9 seconden. Topsnelheid 308 km/h. Geen schade, geen roker, garagegestald.',
    verkoper:'R. Smeets',locatie:'Den Haag',
    schadeTechnisch:'Geen',schadeExterieur:'Geen',schadeInterieur:'Geen',schadeBanden:'Alle banden 7mm+ profiel, velgen onbeschadigd',
    schade:'Geen schade gemeld',tellerstand:'Logisch',terugroepactie:'Nee',
    fotos:['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80','https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80','https://images.unsplash.com/photo-1526726538690-5cbf956ae2fd?w=800&q=80','https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80']
  },
  {
    id:5,kavelnummer:'WD-2026-0005',type:'Klassiek',merk:'Volkswagen',model:'Kever 1302S',jaar:1971,km:88000,
    brandstof:'Benzine',transmissie:'Handgeschakeld',kleur:'Okergeel',apk:'2025-12-01',
    vermogen:'50 pk',cilinderinhoud:'1285 cc',co2:'-',gewicht:'870 kg',
    deuren:2,zitplaatsen:4,aandrijving:'Achterwiel',emissienorm:'-',
    aantalEigenaren:5,restBpm:0,kenteken:'DR-34-56',
    verkoperType:'particulier',verkoperTel:'',
    startbod:12000,huidigBod:14750,aantalBoden:11,reserveprijs:13500,views:534,
    einddatum:dateFromNow(6),
    beschrijving:'Originele VW Kever 1302S uit 1971 in zeldzame okergele kleur. Gerestaureerd carrosserie, originele motor, nieuw interieur. NAP.\n\nRij-klaar, oldtimer kenteken (vrijstelling wegenbelasting). Inclusief set originele velgen en handleiding.',
    verkoper:'G. Hendriks',locatie:'Eindhoven',
    schadeTechnisch:'Geen — volledig gerestaureerd',schadeExterieur:'Geen — nieuw lakwerk',schadeInterieur:'Geen — nieuw interieur',schadeBanden:'Nieuwe banden, originele velgen',
    schade:'Geen schade — gerestaureerd',tellerstand:'Logisch (oldtimer)',terugroepactie:'Nee',
    fotos:['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80','https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80','https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80','https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?w=800&q=80']
  },
  {
    id:6,kavelnummer:'WD-2026-0006',type:'Stationwagon',merk:'Volvo',model:'V90 T6 AWD Inscription',jaar:2021,km:44000,
    brandstof:'Hybride',transmissie:'Automaat',kleur:'Blauw metallic',apk:'2026-09-12',
    vermogen:'340 pk',cilinderinhoud:'1969 cc',co2:'57 g/km',gewicht:'2.120 kg',
    deuren:5,zitplaatsen:5,aandrijving:'AWD',emissienorm:'Euro 6d',
    aantalEigenaren:1,restBpm:4580,kenteken:'L-456-GH',
    verkoperType:'zakelijk',verkoperTel:'0620987654',
    startbod:38000,huidigBod:41200,aantalBoden:7,reserveprijs:40000,views:428,
    einddatum:dateFromNow(5),
    beschrijving:'Volvo V90 T6 AWD Plug-in Hybrid Inscription. Bowers & Wilkins audio, Head-up display, luchtvering, 360° camera, Pilot Assist.\n\n46 km volledig elektrisch bereik. IntelliSafe Pro. Luchtzuivering met PM2.5-sensor.',
    verkoper:'Volvo Select Haarlem',locatie:'Haarlem',
    schadeTechnisch:'Geen',schadeExterieur:'Geen',schadeInterieur:'Geen',schadeBanden:'Alle banden 6mm+ profiel',
    schade:'Geen schade gemeld',tellerstand:'Logisch',terugroepactie:'Nee',
    fotos:['https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=800&q=80','https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80','https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80','https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80']
  },
  {
    id:7,kavelnummer:'WD-2026-0007',type:'SUV',merk:'Audi',model:'Q5 50 TFSI e Quattro S-Line',jaar:2022,km:29000,
    brandstof:'Hybride',transmissie:'Automaat',kleur:'Grijs metallic',apk:'2027-01-20',
    vermogen:'299 pk',cilinderinhoud:'1984 cc',co2:'38 g/km',gewicht:'2.070 kg',
    deuren:5,zitplaatsen:5,aandrijving:'Quattro AWD',emissienorm:'Euro 6d',
    aantalEigenaren:2,restBpm:5230,kenteken:'P-789-IJ',
    verkoperType:'particulier',verkoperTel:'',
    startbod:44000,huidigBod:47600,aantalBoden:9,reserveprijs:45000,views:621,
    einddatum:dateFromNow(3),
    beschrijving:'Audi Q5 55 TFSI e Quattro S-Line. Virtual Cockpit Pro, Matrix LED, panoramadak, luchtvering, adaptief onderstel, Audi Connect Pro.\n\n42 km elektrisch bereik. B&O Sound System. Privacy glas. Alcantara/leder sportinterieur.',
    verkoper:'T. Willems',locatie:'Breda',
    schadeTechnisch:'Geen',schadeExterieur:'Geen',schadeInterieur:'Geen',schadeBanden:'Alle banden 5mm+ profiel',
    schade:'Geen schade gemeld',tellerstand:'Logisch',terugroepactie:'Nee',
    fotos:['https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80','https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=800&q=80','https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&q=80','https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80']
  },
  {
    id:8,kavelnummer:'WD-2026-0008',type:'Sedan',merk:'Toyota',model:'Camry 2.5 Hybrid Business',jaar:2023,km:18000,
    brandstof:'Hybride',transmissie:'Automaat',kleur:'Parelwit',apk:'2028-04-05',
    vermogen:'218 pk',cilinderinhoud:'2487 cc',co2:'100 g/km',gewicht:'1.620 kg',
    deuren:4,zitplaatsen:5,aandrijving:'Voorwiel',emissienorm:'Euro 6d',
    aantalEigenaren:1,restBpm:3150,kenteken:'S-012-KL',
    verkoperType:'zakelijk',verkoperTel:'0631234567',
    startbod:34000,huidigBod:35500,aantalBoden:3,reserveprijs:34500,views:189,
    einddatum:dateFromNow(7),
    beschrijving:'Bijna nieuwe Toyota Camry Hybrid. Full option, JBL audio, Safety Sense 3.0, adaptieve cruise.\n\nZakelijk gebruik, geen schade. Toyota-garantie tot 2028. Verbruik slechts 4,5L/100km gemiddeld.',
    verkoper:'Toyota Dealer Groningen',locatie:'Groningen',
    schadeTechnisch:'Geen',schadeExterieur:'Geen',schadeInterieur:'Geen',schadeBanden:'Banden nieuw, 8mm profiel',
    schade:'Geen schade gemeld',tellerstand:'Logisch',terugroepactie:'Nee',
    fotos:['https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80','https://images.unsplash.com/photo-1551830820-330a71b99659?w=800&q=80','https://images.unsplash.com/photo-1547744152-14d985cb937f?w=800&q=80','https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80']
  }
];

// ══════════════════════════════════════════════════════════════════════════════
// HELPERS
// ══════════════════════════════════════════════════════════════════════════════
function fmt(n) { return '€ ' + Number(n).toLocaleString('nl-NL'); }
function timeLeft(date) {
  const diff = new Date(date) - Date.now();
  if (diff <= 0) return { d:0, h:0, m:0, s:0 };
  const s = Math.floor(diff/1000);
  return { d:Math.floor(s/86400), h:Math.floor((s%86400)/3600), m:Math.floor((s%3600)/60), s:s%60 };
}
function pad(n) { return String(n).padStart(2,'0'); }
function fmtDate(str) {
  if (!str || str.length < 8) return '-';
  const y = str.substring(0,4), m = str.substring(4,6), d = str.substring(6,8);
  return `${d}-${m}-${y}`;
}

let currentListings = [...CARS];
let currentCarId = null;
let uploadedFiles = [];
let timers = [];

// ══════════════════════════════════════════════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════════════════════════════════════════════
function showPage(id) {
  if ((id === 'account' || id === 'plaatsen') && !getSession()) { showToast('Log eerst in om deze pagina te bekijken.'); id = 'inloggen'; }
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + id);
  if (page) { page.classList.add('active'); window.scrollTo(0,0); }
  if (id === 'home') renderHome();
  if (id === 'aanbod') { loadSavedFilters(); renderAanbod(); }
  if (id === 'account') setTimeout(loadAccountPage, 50);
  if (id === 'registreren') setTimeout(() => regGotoStap(1), 50);
  if (id === 'merken') renderMerkenGrid();
  if (id === 'fav-vergelijk') renderFavCompare();
  if (id === 'admin') renderAdminDashboard();
}
function toggleMenu() { document.getElementById('mobileMenu').classList.toggle('open'); }

// ══════════════════════════════════════════════════════════════════════════════
// RENDER CARD
// ══════════════════════════════════════════════════════════════════════════════
function getFavs() { return JSON.parse(localStorage.getItem('av_favs') || '[]'); }
function saveFavs(f) { localStorage.setItem('av_favs', JSON.stringify(f)); }
function isFav(id) { return getFavs().includes(id); }
function toggleFav(id, e) {
  e.stopPropagation();
  const session = getSession();
  if (!session) { showToast('Log in om auto\'s op te slaan als favoriet.'); return; }
  let favs = getFavs();
  if (favs.includes(id)) {
    favs = favs.filter(f => f !== id);
    showToast('Verwijderd uit favorieten');
  } else {
    favs.push(id);
    showToast('Toegevoegd aan favorieten ❤️');
  }
  saveFavs(favs);
  // update card fav buttons
  document.querySelectorAll(`.fav-btn[data-id="${id}"]`).forEach(btn => {
    btn.classList.toggle('fav-active', favs.includes(id));
    btn.innerHTML = favs.includes(id) ? heartSVG(true) : heartSVG(false);
  });
  // update detail action button (dab)
  document.querySelectorAll(`.dab[data-id="${id}"]`).forEach(btn => {
    btn.classList.toggle('dab-fav-active', favs.includes(id));
    const icon = btn.querySelector('.dab-icon');
    if (icon) icon.innerHTML = favs.includes(id) ? heartSVG(true) : heartSVG(false);
  });
}
function heartSVG(filled) {
  return filled
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="#ef4444" stroke="#ef4444" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
}

function avScore(car) {
  const age = new Date().getFullYear() - car.jaar;
  let s = 0;
  s += car.km < 50000 ? 3 : car.km < 100000 ? 2 : 1;
  s += age < 3 ? 3 : age < 7 ? 2 : 1;
  s += car.schade.includes('Geen') ? 2 : 0;
  s += car.tellerstand === 'Logisch' || car.tellerstand.includes('Logisch') ? 1 : 0;
  s += car.terugroepactie === 'Nee' ? 1 : 0;
  return Math.min(10, s);
}

function prijsLabel(car) {
  const age = new Date().getFullYear() - car.jaar;
  const kmF = car.km > 150000 ? 0.75 : car.km > 100000 ? 0.85 : car.km > 50000 ? 0.93 : 1;
  const ageF = Math.max(0.4, 1 - age * 0.06);
  const base = car.startbod / 0.85;
  const low = Math.round(base * ageF * kmF * 0.9 / 100) * 100;
  const high = Math.round(base * ageF * kmF * 1.1 / 100) * 100;
  if (car.huidigBod < low) return { label:'Goed', cls:'good' };
  if (car.huidigBod > high) return { label:'Hoog', cls:'high' };
  return { label:'Marktwaarde', cls:'avg' };
}

function watchersCount(car) {
  return 3 + car.aantalBoden * 2 + (car.id * 7 % 11);
}

function maandlast(prijs) {
  const r = 0.05 / 12;
  return Math.round(prijs * r / (1 - Math.pow(1 + r, -60)));
}

function renderCard(car) {
  const t = timeLeft(car.einddatum);
  const totalHours = t.d * 24 + t.h;
  const timerStr = t.d > 0 ? `${t.d}d ${pad(t.h)}u` : `${pad(t.h)}:${pad(t.m)}:${pad(t.s)}`;
  const urgent = t.d === 0;
  const timerRed = totalHours < 24;
  const fav = isFav(car.id);
  const score = avScore(car);
  const scoreColor = score >= 8 ? '#16a34a' : score >= 6 ? '#2563EB' : '#f97316';
  const pl = prijsLabel(car);
  const views = car.views || watchersCount(car);
  return `
    <div class="listing-card" onclick="openDetail(${car.id})" tabindex="0" onkeydown="if(event.key==='Enter')openDetail(${car.id})">
      <div class="card-img">
        <img src="${car.fotos[0]}" alt="${car.merk} ${car.model}" loading="lazy" width="400" height="250">
        <span class="card-badge${urgent?' urgent':''}">${car.type}</span>
        <span class="card-timer${timerRed?' timer-red':''}" id="timer-${car.id}">
          <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${timerStr}
        </span>
        <button class="fav-btn${fav?' fav-active':''}" data-id="${car.id}" onclick="toggleFav(${car.id},event)" aria-label="Favoriet">${heartSVG(fav)}</button>
        <button class="compare-btn${compareIds.includes(car.id)?' compare-active':''}" data-id="${car.id}" onclick="toggleCompare(${car.id},event)" title="Vergelijken">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
        </button>
        <div class="av-score-badge" style="background:${scoreColor}" title="WheelDeal Score">${score}<span>/10</span></div>
      </div>
      <div class="card-body">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:.3rem">
          <div class="card-title" style="margin-bottom:0">${car.jaar} ${car.merk} ${car.model}</div>
          <span style="font-size:.68rem;color:#94a3b8;font-weight:600;white-space:nowrap">${car.kavelnummer || ''}</span>
        </div>
        <div class="card-meta">
          <span><svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>${car.locatie}</span>
          <span>${Number(car.km).toLocaleString('nl-NL')} km</span>
          <span>${car.brandstof}</span>
          <span>${car.aantalEigenaren || '-'} eigenaar${(car.aantalEigenaren||0)!==1?'s':''}</span>
        </div>
        <div class="card-footer">
          <div class="card-price"><small>Huidig bod</small><strong>${fmt(car.huidigBod)}</strong></div>
          <span class="prijs-label prijs-${pl.cls}">${pl.label}</span>
        </div>
        <div class="card-bottom-row">
          <span class="watchers-count"><svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>${views} weergaven</span>
          <span style="font-size:.75rem;color:#64748b">${car.aantalBoden} boden</span>
        </div>
      </div>
    </div>`;
}

// ══════════════════════════════════════════════════════════════════════════════
// HOME
// ══════════════════════════════════════════════════════════════════════════════
function renderHome() {
  const el = document.getElementById('homeListing');
  if (!el) return;
  const featured = [...CARS].sort((a,b) => b.aantalBoden - a.aantalBoden).slice(0,3);
  el.innerHTML = featured.map(renderCard).join('');

  // Recently viewed
  const recent = JSON.parse(localStorage.getItem('av_recent') || '[]');
  const recentCars = recent.map(id => CARS.find(c => c.id === id)).filter(Boolean);
  const recentSection = document.getElementById('recentlyViewedSection');
  const recentGrid = document.getElementById('recentlyViewedGrid');
  if (recentSection && recentGrid) {
    if (recentCars.length) {
      recentSection.style.display = '';
      recentGrid.innerHTML = recentCars.map(renderCard).join('');
    } else {
      recentSection.style.display = 'none';
    }
  }

  startTimers();
  checkOutbid();
}

// ══════════════════════════════════════════════════════════════════════════════
// AANBOD
// ══════════════════════════════════════════════════════════════════════════════
function renderAanbod() {
  saveFilters();
  const cat = document.getElementById('filterCat')?.value || '';
  const merk = document.getElementById('filterMerk')?.value || '';
  const maxPrice = Number(document.getElementById('filterPrice')?.value || 100000);
  const maxKm = Number(document.getElementById('filterKm')?.value || 0);
  const minJaar = Number(document.getElementById('filterJaar')?.value || 0);
  const maxMaand = Number(document.getElementById('filterMaand')?.value || 0);
  const maxCo2 = Number(document.getElementById('filterCo2')?.value || 0);
  const emissie = document.getElementById('filterEmissie')?.value || '';
  const stad = (document.getElementById('filterStad')?.value || '').toLowerCase().trim();
  currentListings = CARS.filter(c => {
    if (cat && c.type !== cat) return false;
    if (merk && c.merk !== merk) return false;
    if (c.startbod > maxPrice) return false;
    if (maxKm && c.km > maxKm) return false;
    if (minJaar && c.jaar < minJaar) return false;
    if (maxMaand && maandlast(c.huidigBod) > maxMaand) return false;
    if (maxCo2) {
      const co2num = parseInt(c.co2);
      if (!isNaN(co2num) && co2num > maxCo2) return false;
    }
    if (emissie) {
      if (emissie === 'Emissievrij' && c.emissienorm !== 'Emissievrij') return false;
      if (emissie === 'Euro 6' && !c.emissienorm.includes('Euro 6') && c.emissienorm !== 'Emissievrij') return false;
      if (emissie === 'Euro 5' && !c.emissienorm.includes('Euro 5') && !c.emissienorm.includes('Euro 6') && c.emissienorm !== 'Emissievrij') return false;
    }
    if (stad && !c.locatie.toLowerCase().includes(stad)) return false;
    return true;
  });
  checkSavedSearchAlert();
  const grid = document.getElementById('aanbodGrid');
  const count = document.getElementById('resultCount');
  if (!grid) return;
  // Skeleton loading effect
  grid.innerHTML = renderSkeletons(6);
  if (count) count.textContent = 'Laden...';
  setTimeout(() => {
    grid.innerHTML = currentListings.length
      ? currentListings.map(renderCard).join('')
      : '<div style="grid-column:1/-1;text-align:center;padding:3rem;color:#64748b"><p>Geen auto\'s gevonden. Pas je filters aan.</p></div>';
    if (count) count.textContent = `${currentListings.length} auto${currentListings.length!==1?'\'s':''} gevonden`;
    startTimers();
  }, 450);
}

function sortListings(val) {
  if (val === 'prijs-laag') currentListings.sort((a,b) => a.startbod - b.startbod);
  else if (val === 'prijs-hoog') currentListings.sort((a,b) => b.startbod - a.startbod);
  else if (val === 'einddatum') currentListings.sort((a,b) => new Date(a.einddatum) - new Date(b.einddatum));
  else currentListings.sort((a,b) => b.id - a.id);
  const grid = document.getElementById('aanbodGrid');
  if (grid) grid.innerHTML = currentListings.map(renderCard).join('');
  startTimers();
}

function resetFilters() {
  ['filterCat','filterMerk','filterKm','filterJaar','filterStad','filterEmissie'].forEach(id => { const el = document.getElementById(id); if (el) el.value = ''; });
  const fp = document.getElementById('filterPrice');
  if (fp) { fp.value = 100000; document.getElementById('priceVal').textContent = '€ 100.000'; }
  const fm = document.getElementById('filterMaand');
  if (fm) { fm.value = 2000; const mv = document.getElementById('maandVal'); if(mv) mv.textContent = '€ 2.000/mnd'; }
  const fc = document.getElementById('filterCo2');
  if (fc) fc.value = '';
  localStorage.removeItem('av_filters');
  renderAanbod();
}

function filterAndShow(type) {
  showPage('aanbod');
  setTimeout(() => { const el = document.getElementById('filterCat'); if (el) { el.value = type; renderAanbod(); } }, 50);
}

function doSearch() {
  const q = document.getElementById('searchInput')?.value.toLowerCase().trim();
  showPage('aanbod');
  setTimeout(() => {
    if (!q) { renderAanbod(); return; }
    const results = CARS.filter(c => `${c.merk} ${c.model} ${c.type} ${c.brandstof} ${c.kleur}`.toLowerCase().includes(q));
    const grid = document.getElementById('aanbodGrid');
    const count = document.getElementById('resultCount');
    if (grid) grid.innerHTML = results.length ? results.map(renderCard).join('') : '<div style="grid-column:1/-1;text-align:center;padding:3rem;color:#64748b"><p>Geen resultaten voor "'+q+'".</p></div>';
    if (count) count.textContent = `${results.length} resultaten voor "${q}"`;
    currentListings = results;
    startTimers();
  }, 50);
}

// ══════════════════════════════════════════════════════════════════════════════
// DETAIL PAGE (uitgebreid)
// ══════════════════════════════════════════════════════════════════════════════
function openDetail(id) {
  const car = CARS.find(c => c.id === id);
  if (!car) return;
  currentCarId = id;
  sliderIndex = 0;
  sliderTotal = car.fotos.length;

  // Track recently viewed
  let recent = JSON.parse(localStorage.getItem('av_recent') || '[]');
  recent = [id, ...recent.filter(r => r !== id)].slice(0, 6);
  localStorage.setItem('av_recent', JSON.stringify(recent));
  const t = timeLeft(car.einddatum);

  const slides = car.fotos.map((f, i) =>
    `<img src="${f}" alt="${car.merk} ${car.model} foto ${i+1}" class="slide-img" loading="${i===0?'eager':'lazy'}">`
  ).join('');

  const thumbs = car.fotos.map((f, i) =>
    `<img src="${f}" alt="foto ${i+1}" class="slider-thumb${i===0?' active':''}" onclick="sliderGoto(${i})" loading="lazy">`
  ).join('');

  const allSpecs = {
    'Merk':car.merk, 'Model':car.model, 'Bouwjaar':car.jaar, 'Kilometerstand':Number(car.km).toLocaleString('nl-NL')+' km',
    'Brandstof':car.brandstof, 'Transmissie':car.transmissie, 'Vermogen':car.vermogen,
    'Cilinderinhoud':car.cilinderinhoud, 'CO₂-uitstoot':car.co2, 'Emissienorm':car.emissienorm,
    'Aandrijving':car.aandrijving, 'Kleur':car.kleur, 'Deuren':car.deuren, 'Zitplaatsen':car.zitplaatsen,
    'Gewicht':car.gewicht, 'APK geldig tot':car.apk,
    'Aantal eigenaren':car.aantalEigenaren || '-',
    'Rest BPM': car.restBpm ? fmt(car.restBpm) : 'N.v.t.'
  };
  const specsHtml = Object.entries(allSpecs).map(([k,v]) =>
    `<div class="spec-item"><small>${k}</small><strong>${v || '-'}</strong></div>`
  ).join('');

  // Schade/tellerstand/terugroep status
  const schadeBadge = car.schade.includes('Geen') ? '<span class="status-badge ok">Geen schade gemeld</span>' : `<span class="status-badge warn">${car.schade}</span>`;
  const tellerBadge = car.tellerstand === 'Logisch' || car.tellerstand.includes('Logisch') ? '<span class="status-badge ok">Logisch</span>' : '<span class="status-badge danger">Onlogisch</span>';
  const recallBadge = car.terugroepactie === 'Nee' ? '<span class="status-badge ok">Geen openstaande terugroepactie</span>' : '<span class="status-badge danger">Openstaande terugroepactie!</span>';

  document.getElementById('detailContent').innerHTML = `
    <div class="photo-slider" id="photoSlider">
      <div class="slider-track" id="sliderTrack">${slides}</div>
      <button class="slider-btn slider-prev" onclick="sliderNav(-1)" aria-label="Vorige foto">
        <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <button class="slider-btn slider-next" onclick="sliderNav(1)" aria-label="Volgende foto">
        <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
      <div class="slider-dots">${car.fotos.map((_,i)=>`<button class="slider-dot${i===0?' active':''}" onclick="sliderGoto(${i})" aria-label="Foto ${i+1}"></button>`).join('')}</div>
      <div class="slider-counter">1 / ${car.fotos.length}</div>
    </div>
    <div class="slider-thumbs">${thumbs}</div>
    <div class="detail-layout">
      <div>
        <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:.75rem;flex-wrap:wrap">
          <span class="kavel-badge"><svg width="10" height="10" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/></svg> ${car.kavelnummer || 'WD-0000'}</span>
          ${car.restBpm ? `<span class="bpm-badge">Rest BPM: ${fmt(car.restBpm)}</span>` : ''}
          ${car.verkoperType === 'zakelijk' ? '<span style="font-size:.72rem;font-weight:700;background:#eff6ff;color:#2563EB;padding:.2rem .6rem;border-radius:6px">Zakelijk</span>' : '<span style="font-size:.72rem;font-weight:700;background:#f0fdf4;color:#16a34a;padding:.2rem .6rem;border-radius:6px">Particulier</span>'}
        </div>
        <div class="detail-tags">
          <span class="tag">${car.type}</span>
          <span class="tag">${car.brandstof}</span>
          <span class="tag">${car.transmissie}</span>
          <span class="tag">${car.vermogen}</span>
          ${car.kleur ? `<span class="tag">${car.kleur}</span>` : ''}
          <span class="tag">${car.aantalEigenaren || '-'} eigenaar${(car.aantalEigenaren||0)!==1?'s':''}</span>
        </div>
        <div class="detail-info">
          <div style="display:flex;align-items:center;gap:.75rem;margin-bottom:.6rem;flex-wrap:wrap">
            <div class="av-score-detail" style="background:${avScore(car) >= 8 ? '#16a34a' : avScore(car) >= 6 ? '#2563EB' : '#f97316'}">WheelDeal Score: <strong>${avScore(car)}/10</strong></div>
            <span class="prijs-label prijs-${prijsLabel(car).cls}" style="font-size:.82rem">${prijsLabel(car).label}</span>
            <span style="font-size:.82rem;color:#64748b"><svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" style="vertical-align:middle"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg> ${car.views || watchersCount(car)} weergaven</span>
          </div>
          <h1>${car.jaar} ${car.merk} ${car.model}</h1>
          <div class="card-meta" style="margin-bottom:1.5rem">
            <span><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>${car.locatie}</span>
            <span>${Number(car.km).toLocaleString('nl-NL')} km</span>
            <span>Verkoper: ${car.verkoper}</span>
            ${car.verkoperType === 'zakelijk' && car.verkoperTel ? `<button class="whatsapp-btn" onclick="event.stopPropagation();window.open('https://wa.me/31${car.verkoperTel.replace(/^0/,'')}?text=Hallo, ik heb een vraag over ${encodeURIComponent(car.merk+' '+car.model)} (${car.kavelnummer})','_blank')"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.612.638l4.603-1.209A11.95 11.95 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.209 0-4.255-.713-5.919-1.922l-.414-.305-2.726.716.73-2.665-.334-.424A9.935 9.935 0 012 12C2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/></svg>WhatsApp</button>` : ''}
          </div>
        </div>

        <!-- PRIJSADVIES -->
        ${renderPriceAdvice(car)}

        <!-- VERKOPER -->
        ${renderSellerCard(car)}

        <!-- CARVERTICAL -->
        <div class="carvertical-card" onclick="window.open('https://www.carvertical.com/nl/voertuiggeschiedenis/${car.kenteken || ''}','_blank')">
          <div class="carvertical-icon"><svg width="20" height="20" fill="none" stroke="#60a5fa" stroke-width="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></div>
          <div style="flex:1"><strong>Voertuigrapport bekijken</strong><span>Bekijk de volledige geschiedenis via CarVertical — schade, km-stand, eigenaren</span></div>
          <svg width="16" height="16" fill="none" stroke="#64748b" stroke-width="2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
        </div>

        <!-- STATUS CHECKS -->
        <div class="detail-section">
          <h3>Voertuigstatus</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:.75rem">
            <div class="rdw-item"><small>Schade</small>${schadeBadge}</div>
            <div class="rdw-item"><small>Tellerstandoordeel</small>${tellerBadge}</div>
            <div class="rdw-item"><small>Terugroepactie</small>${recallBadge}</div>
            <div class="rdw-item"><small>Aantal eigenaren</small><strong>${car.aantalEigenaren || '-'}</strong></div>
          </div>
        </div>

        <!-- SCHADE DETAILS (tabs) -->
        <div class="detail-section">
          <h3>Schaderapport</h3>
          <div class="damage-tabs">
            <button class="damage-tab active" onclick="switchDamageTab(this,'dmg-tech')">Technisch</button>
            <button class="damage-tab" onclick="switchDamageTab(this,'dmg-ext')">Exterieur</button>
            <button class="damage-tab" onclick="switchDamageTab(this,'dmg-int')">Interieur</button>
            <button class="damage-tab" onclick="switchDamageTab(this,'dmg-band')">Banden & wielen</button>
          </div>
          <div id="dmg-tech" class="damage-panel active">
            <div class="damage-item">
              <svg width="16" height="16" fill="none" stroke="${(car.schadeTechnisch||'Geen').includes('Geen')?'#16a34a':'#f59e0b'}" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
              <div><strong>Technische staat</strong><span>${car.schadeTechnisch || 'Geen schade gemeld'}</span></div>
            </div>
          </div>
          <div id="dmg-ext" class="damage-panel">
            <div class="damage-item">
              <svg width="16" height="16" fill="none" stroke="${(car.schadeExterieur||'Geen').includes('Geen')?'#16a34a':'#f59e0b'}" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
              <div><strong>Exterieur</strong><span>${car.schadeExterieur || 'Geen schade gemeld'}</span></div>
            </div>
          </div>
          <div id="dmg-int" class="damage-panel">
            <div class="damage-item">
              <svg width="16" height="16" fill="none" stroke="${(car.schadeInterieur||'Geen').includes('Geen')?'#16a34a':'#f59e0b'}" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
              <div><strong>Interieur</strong><span>${car.schadeInterieur || 'Geen schade gemeld'}</span></div>
            </div>
          </div>
          <div id="dmg-band" class="damage-panel">
            <div class="damage-item">
              <svg width="16" height="16" fill="none" stroke="${(car.schadeBanden||'Geen').includes('Geen')?'#16a34a':'#2563EB'}" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>
              <div><strong>Banden & wielen</strong><span>${car.schadeBanden || 'Geen informatie'}</span></div>
            </div>
          </div>
        </div>

        <!-- BESCHRIJVING -->
        <div class="detail-section">
          <h3>Omschrijving</h3>
          <p style="color:#475569;line-height:1.8;white-space:pre-line">${car.beschrijving}</p>
        </div>

        <!-- SPECIFICATIES -->
        <div class="detail-section">
          <h3>Specificaties</h3>
          <div class="specs-grid" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">${specsHtml}</div>
        </div>

        <!-- VERGELIJKBARE VERKOPEN -->
        ${renderComparables(car)}

        <!-- VRAGEN AAN VERKOPER -->
        <div class="detail-section">
          <h3>Vraag stellen aan verkoper</h3>
          <div class="ask-seller">
            <textarea id="sellerQuestion" class="ask-textarea" placeholder="Stel een vraag over dit voertuig…" rows="3"></textarea>
            <button class="btn-primary" style="margin-top:.75rem" onclick="sendQuestion(${car.id})">Vraag versturen</button>
            <div id="questionConfirm" style="display:none;margin-top:.75rem;color:#16a34a;font-size:.88rem;font-weight:600">Vraag verstuurd! De verkoper reageert binnen 24 uur.</div>
          </div>
        </div>

        <!-- BEOORDELINGEN -->
        ${renderReviews(car)}
      </div>

      <!-- BID CARD -->
      <div>
        <div class="bid-card">
          <div class="current-bid">
            <small>Huidig hoogste bod</small>
            <div class="amount" id="detailBidAmount">${fmt(car.huidigBod)}</div>
            <div style="font-size:.8rem;color:#64748b;margin-top:.25rem">${car.aantalBoden} boden uitgebracht</div>
          </div>
          <div class="countdown" id="detailCountdown">
            <div class="countdown-unit"><div class="num" id="cd-d">${pad(t.d)}</div><div class="lbl">dagen</div></div>
            <div class="countdown-unit"><div class="num" id="cd-h">${pad(t.h)}</div><div class="lbl">uur</div></div>
            <div class="countdown-unit"><div class="num" id="cd-m">${pad(t.m)}</div><div class="lbl">min</div></div>
            <div class="countdown-unit"><div class="num" id="cd-s">${pad(t.s)}</div><div class="lbl">sec</div></div>
          </div>
          <button class="btn-primary" style="width:100%;font-size:1rem;padding:.85rem" onclick="openBidModal(${car.id})">Bod uitbrengen</button>
          <div class="detail-action-row">
            <button class="dab${isFav(car.id)?' dab-fav-active':''}" data-id="${car.id}" onclick="toggleFav(${car.id},event)">
              <span class="dab-icon dab-icon-heart">${heartSVG(isFav(car.id))}</span>
              <span class="dab-label">Bewaar</span>
            </button>
            <button class="dab" onclick="shareAuto(${car.id})">
              <span class="dab-icon dab-icon-share">
                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
              </span>
              <span class="dab-label">Delen</span>
            </button>
            <button class="dab" onclick="addToCalendar(${car.id})">
              <span class="dab-icon dab-icon-cal">
                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              </span>
              <span class="dab-label">Agenda</span>
            </button>
          </div>
          <div class="reminder-box">
            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            <div class="reminder-box-text"><strong>E-mail herinnering</strong>Ontvang een melding 1 uur voor het einde van de veiling.</div>
            <button class="btn-reminder" id="reminderBtn" onclick="setEmailReminder(${car.id})">Instellen</button>
          </div>
          <div class="notif-optin" id="notifOptin">
            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
            <div class="notif-optin-text"><strong>Push-notificatie</strong><span>Melding als je overboden wordt</span></div>
            <label class="notif-toggle-switch">
              <input type="checkbox" id="notifToggle" onchange="toggleNotifPref(${car.id})"${isNotifEnabled(car.id) ? ' checked' : ''}>
              <span class="notif-slider"></span>
            </label>
          </div>
          <div style="margin-top:1.25rem">
            <div style="font-size:.8rem;font-weight:700;color:#64748b;margin-bottom:.5rem;text-transform:uppercase;letter-spacing:.05em">Recente biedingen</div>
            <div class="bid-history" id="bidHistory">${generateFakeBids(car)}</div>
          </div>
          <div style="margin-top:1.25rem;padding-top:1rem;border-top:1px solid #e2e8f0;font-size:.82rem;color:#64748b">
            <div style="display:flex;gap:.5rem;margin-bottom:.4rem">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              Betaling rechtstreeks — alleen fee naar WheelDeal
            </div>
            <div style="display:flex;gap:.5rem;margin-bottom:.4rem">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/></svg>
              Geverifieerde verkoper
            </div>
            <div style="display:flex;gap:.5rem;margin-bottom:.4rem">
              <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
              RDW-geverifieerd kenteken
            </div>
            ${car.tellerstand === 'Logisch' || car.tellerstand.includes('Logisch') ? `<div style="display:flex;gap:.5rem;margin-bottom:.4rem;color:#16a34a;font-weight:600">
              <svg width="14" height="14" fill="none" stroke="#16a34a" stroke-width="2" viewBox="0 0 24 24"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
              Geverifieerde km-stand (RDW)
            </div>` : ''}
          </div>
          <div class="transport-card">
            <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
            <div><strong>Transport nodig?</strong><span>Kan je de auto niet ophalen? Wij regelen transport door heel Nederland vanaf € 249,-</span></div>
          </div>
          <button id="meldBtn" onclick="meldAdvertentie(${car.id})" style="margin-top:1rem;width:100%;background:none;border:1px solid #e2e8f0;border-radius:8px;padding:.55rem;font-size:.8rem;color:#94a3b8;cursor:pointer;transition:.2s;font-family:'Josefin Sans',sans-serif" onmouseover="this.style.borderColor='#fca5a5';this.style.color='#dc2626'" onmouseout="if(!this.disabled){this.style.borderColor='#e2e8f0';this.style.color='#94a3b8'}">
            ⚑ Misleidende advertentie melden
          </button>
        </div>
      </div>
    </div>
    ${renderSimilarCarousel(car)}`;

  showPage('detail');
  startDetailCountdown(car);
  setTimeout(initSliderTouch, 100);
}

let sliderIndex = 0;
let sliderTotal = 0;
let sliderStartX = 0;

function sliderNav(dir) {
  sliderGoto((sliderIndex + dir + sliderTotal) % sliderTotal);
}

function sliderGoto(n) {
  sliderIndex = n;
  const track = document.getElementById('sliderTrack');
  if (track) track.style.transform = `translateX(-${n * 100}%)`;
  document.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === n));
  document.querySelectorAll('.slider-thumb').forEach((t, i) => t.classList.toggle('active', i === n));
  const counter = document.querySelector('.slider-counter');
  if (counter) counter.textContent = `${n + 1} / ${sliderTotal}`;
}

// ══════════════════════════════════════════════════════════════════════════════
// PRIJSADVIES
// ══════════════════════════════════════════════════════════════════════════════
function renderPriceAdvice(car) {
  const age = new Date().getFullYear() - car.jaar;
  const kmFactor = car.km > 150000 ? 0.75 : car.km > 100000 ? 0.85 : car.km > 50000 ? 0.93 : 1;
  const ageFactor = Math.max(0.4, 1 - age * 0.06);
  const base = car.startbod / 0.85;
  const low = Math.round(base * ageFactor * kmFactor * 0.9 / 100) * 100;
  const high = Math.round(base * ageFactor * kmFactor * 1.1 / 100) * 100;
  const current = car.huidigBod;
  const pct = Math.min(100, Math.max(0, Math.round((current - low) / (high - low) * 100)));
  const inRange = current >= low && current <= high;
  const label = current < low ? 'Onder marktwaarde — goede kans!' : current > high ? 'Boven marktwaarde' : 'Binnen marktwaarde';
  const labelColor = current < low ? '#16a34a' : current > high ? '#dc2626' : '#2563EB';
  return `
    <div class="price-advice-card">
      <div class="price-advice-icon">
        <svg width="22" height="22" fill="none" stroke="#fff" stroke-width="2" viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
      </div>
      <div class="price-advice-body">
        <small>Marktwaarde schatting</small>
        <div class="price-advice-range">${fmt(low)} – ${fmt(high)}</div>
        <div class="price-advice-note" style="color:${labelColor};font-weight:700">${label}</div>
      </div>
      <div class="price-bar-wrap">
        <div class="price-bar-bg">
          <div class="price-bar-fill" style="width:${pct}%">
            <div class="price-marker" title="Huidig bod: ${fmt(current)}"></div>
          </div>
        </div>
      </div>
    </div>`;
}

// ══════════════════════════════════════════════════════════════════════════════
// VERKOPERSKAART + ID BADGE
// ══════════════════════════════════════════════════════════════════════════════
function renderSellerCard(car) {
  const initials = car.verkoper.split(' ').map(w => w[0]).join('').substring(0,2).toUpperCase();
  const reviews = JSON.parse(localStorage.getItem('av_reviews') || '[]').filter(r => r.verkoper === car.verkoper);
  const avg = reviews.length ? (reviews.reduce((s,r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;
  const stars = avg ? '★'.repeat(Math.round(avg)) + '☆'.repeat(5 - Math.round(avg)) : '☆☆☆☆☆';
  return `
    <div class="seller-card">
      <div class="seller-avatar-lg">${initials}</div>
      <div class="seller-info">
        <div class="seller-name-row">
          <strong>${car.verkoper}</strong>
          <span class="id-badge">
            <svg width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/></svg>
            ID geverifieerd
          </span>
        </div>
        <div class="seller-stars">
          ${stars}
          <span>${avg ? `${avg}/5 (${reviews.length} beoordelingen)` : 'Nog geen beoordelingen'}</span>
        </div>
        <div class="seller-meta-row">Locatie: ${car.locatie} · Particuliere verkoper</div>
      </div>
    </div>`;
}

// ══════════════════════════════════════════════════════════════════════════════
// BEOORDELINGEN / REVIEWS
// ══════════════════════════════════════════════════════════════════════════════
let reviewStarSelected = 0;

function renderReviews(car) {
  const reviews = JSON.parse(localStorage.getItem('av_reviews') || '[]').filter(r => r.verkoper === car.verkoper);
  const reviewItems = reviews.slice(0,5).map(r => `
    <div class="review-item">
      <div class="review-header">
        <div>
          <div class="review-author">${r.naam}</div>
          <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
        </div>
        <div class="review-date">${r.datum}</div>
      </div>
      <div class="review-text">${r.tekst}</div>
    </div>`).join('');
  return `
    <div class="detail-section">
      <h3>Beoordelingen van verkoper</h3>
      <div class="reviews-list">${reviewItems || '<p style="color:var(--muted);font-size:.9rem">Nog geen beoordelingen voor deze verkoper.</p>'}</div>
      <button class="write-review-btn" onclick="toggleReviewForm()">+ Schrijf een beoordeling</button>
      <div class="review-form" id="reviewForm">
        <div style="font-size:.88rem;font-weight:700;margin-bottom:.5rem">Jouw beoordeling</div>
        <div class="star-picker" id="starPicker">
          ${[1,2,3,4,5].map(n => `<button onclick="pickStar(${n})" aria-label="${n} ster">★</button>`).join('')}
        </div>
        <textarea class="ask-textarea" id="reviewText" placeholder="Vertel anderen over je ervaring…" rows="3"></textarea>
        <button class="btn-primary" style="margin-top:.75rem;width:100%" onclick="submitReview('${car.verkoper}')">Beoordeling plaatsen</button>
      </div>
    </div>`;
}

function toggleReviewForm() {
  const f = document.getElementById('reviewForm');
  if (f) f.classList.toggle('open');
}

function pickStar(n) {
  reviewStarSelected = n;
  document.querySelectorAll('#starPicker button').forEach((b, i) => b.classList.toggle('on', i < n));
}

function submitReview(verkoper) {
  const session = getSession();
  if (!session) { showToast('Log in om een beoordeling te schrijven.'); return; }
  if (!reviewStarSelected) { showToast('Kies een sterrenrating.'); return; }
  const tekst = document.getElementById('reviewText')?.value.trim();
  if (!tekst) { showToast('Schrijf een beoordeling.'); return; }
  const reviews = JSON.parse(localStorage.getItem('av_reviews') || '[]');
  reviews.push({ verkoper, userId: session.id, naam: `${session.voornaam} ${session.achternaam[0]}.`, rating: reviewStarSelected, tekst, datum: new Date().toLocaleDateString('nl-NL') });
  localStorage.setItem('av_reviews', JSON.stringify(reviews));
  document.getElementById('reviewForm').classList.remove('open');
  document.getElementById('reviewText').value = '';
  reviewStarSelected = 0;
  showToast('Beoordeling geplaatst. Dank je!');
  // refresh seller card and reviews on page
  openDetail(currentCarId);
}

// ══════════════════════════════════════════════════════════════════════════════
// E-MAIL HERINNERING (EmailJS)
// ══════════════════════════════════════════════════════════════════════════════
function setEmailReminder(carId) {
  const session = getSession();
  if (!session) { showToast('Log in om een herinnering in te stellen.'); showPage('inloggen'); return; }
  const car = CARS.find(c => c.id === carId);
  if (!car) return;
  const btn = document.getElementById('reminderBtn');

  // Store reminder in localStorage
  const reminders = JSON.parse(localStorage.getItem('av_reminders') || '[]');
  const exists = reminders.find(r => r.carId === carId && r.userId === session.id);
  if (exists) { showToast('Herinnering al ingesteld voor deze veiling.'); return; }
  reminders.push({ carId, userId: session.id, email: session.email, carTitle: `${car.jaar} ${car.merk} ${car.model}`, einddatum: car.einddatum.toISOString() });
  localStorage.setItem('av_reminders', JSON.stringify(reminders));

  // EmailJS send (requires emailjs-com SDK + account setup)
  if (window.emailjs) {
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
      to_email: session.email,
      to_name: session.voornaam,
      car_title: `${car.jaar} ${car.merk} ${car.model}`,
      end_time: car.einddatum.toLocaleString('nl-NL'),
      current_bid: fmt(car.huidigBod)
    }).catch(() => {}); // silent fail — localStorage reminder still set
  }

  if (btn) { btn.textContent = '✓ Ingesteld'; btn.classList.add('set'); btn.disabled = true; }
  showToast(`Herinnering ingesteld voor ${car.merk} ${car.model}!`);
}

// ══════════════════════════════════════════════════════════════════════════════
// SHARE
// ══════════════════════════════════════════════════════════════════════════════
function shareAuto(id) {
  const car = CARS.find(c => c.id === id);
  if (!car) return;
  const text = `Bekijk deze veiling: ${car.jaar} ${car.merk} ${car.model} — huidig bod ${fmt(car.huidigBod)} op WheelDeal.nl`;
  const url = `${location.href.split('?')[0]}?auto=${id}`;
  const sharePanel = document.getElementById('sharePanel');
  if (sharePanel) sharePanel.remove();
  const panel = document.createElement('div');
  panel.id = 'sharePanel';
  panel.className = 'share-panel';
  panel.innerHTML = `
    <div class="share-panel-inner">
      <strong>Auto delen</strong>
      <button class="share-btn whatsapp" onclick="window.open('https://wa.me/?text='+encodeURIComponent('${text}'),'_blank')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.126.553 4.12 1.523 5.847L0 24l6.335-1.502C8.023 23.457 9.975 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.885 0-3.648-.52-5.148-1.42l-.368-.219-3.779.896.944-3.68-.24-.38A9.936 9.936 0 0 1 2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/></svg>
        WhatsApp
      </button>
      <button class="share-btn copy" onclick="navigator.clipboard.writeText('${url}');showToast('Link gekopieerd!');document.getElementById('sharePanel').remove()">
        <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        Link kopiëren
      </button>
      <button class="share-btn close-btn" onclick="document.getElementById('sharePanel').remove()">Sluiten</button>
    </div>`;
  document.body.appendChild(panel);
}

// ══════════════════════════════════════════════════════════════════════════════
// AGENDA EXPORT (ICS)
// ══════════════════════════════════════════════════════════════════════════════
function addToCalendar(id) {
  const car = CARS.find(c => c.id === id);
  if (!car) return;
  const end = new Date(car.einddatum);
  const start = new Date(end.getTime() - 30 * 60000);
  const fmt8 = d => d.toISOString().replace(/[-:]/g,'').split('.')[0] + 'Z';
  const ics = [
    'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//WheelDeal.nl//NL',
    'BEGIN:VEVENT',
    `DTSTART:${fmt8(start)}`,
    `DTEND:${fmt8(end)}`,
    `SUMMARY:Veiling eindigt: ${car.jaar} ${car.merk} ${car.model}`,
    `DESCRIPTION:Huidig bod: ${fmt(car.huidigBod)}. Bekijk op WheelDeal.nl`,
    `LOCATION:WheelDeal.nl`,
    'END:VEVENT','END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `veiling-${car.merk}-${car.model}.ics`.replace(/\s/g,'-');
  a.click();
  showToast('Agenda-item gedownload!');
}

// ══════════════════════════════════════════════════════════════════════════════
// SCHADE TABS
// ══════════════════════════════════════════════════════════════════════════════
function switchDamageTab(btn, panelId) {
  btn.closest('.damage-tabs').querySelectorAll('.damage-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const section = btn.closest('.detail-section');
  section.querySelectorAll('.damage-panel').forEach(p => p.classList.remove('active'));
  const panel = document.getElementById(panelId);
  if (panel) panel.classList.add('active');
}

// ══════════════════════════════════════════════════════════════════════════════
// VRAGEN AAN VERKOPER
// ══════════════════════════════════════════════════════════════════════════════
function sendQuestion(carId) {
  const session = getSession();
  if (!session) { showToast('Log eerst in om een vraag te stellen.'); showPage('inloggen'); return; }
  const q = document.getElementById('sellerQuestion')?.value.trim();
  if (!q) { showToast('Vul eerst een vraag in.'); return; }
  const questions = JSON.parse(localStorage.getItem('av_questions') || '[]');
  questions.push({ carId, userId: session.id, naam: `${session.voornaam} ${session.achternaam}`, vraag: q, datum: new Date().toLocaleDateString('nl-NL') });
  localStorage.setItem('av_questions', JSON.stringify(questions));
  document.getElementById('sellerQuestion').value = '';
  const confirm = document.getElementById('questionConfirm');
  if (confirm) confirm.style.display = '';
  showToast('Vraag verstuurd!');
}

// ══════════════════════════════════════════════════════════════════════════════
// VERGELIJKBARE VERKOPEN (waardebepaling)
// ══════════════════════════════════════════════════════════════════════════════
function renderComparables(car) {
  let comps = CARS.filter(c => c.id !== car.id && c.merk === car.merk && Math.abs(c.jaar - car.jaar) <= 3).slice(0, 3);
  if (!comps.length) comps = CARS.filter(c => c.id !== car.id && c.type === car.type).slice(0, 3);
  if (!comps.length) return '';
  const items = comps.map(c => `
    <div class="comp-item" onclick="openDetail(${c.id})">
      <img src="${c.fotos[0]}" alt="${c.merk} ${c.model}" loading="lazy">
      <div class="comp-info">
        <strong>${c.jaar} ${c.model}</strong>
        <div style="font-size:.8rem;color:#64748b">${Number(c.km).toLocaleString('nl-NL')} km · ${c.brandstof}</div>
        <div style="color:var(--blue);font-weight:700;font-size:.95rem;margin-top:.25rem">${fmt(c.huidigBod)}</div>
      </div>
      <svg width="16" height="16" fill="none" stroke="#94a3b8" stroke-width="2" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>
    </div>`).join('');
  return `
    <div class="detail-section">
      <h3>Vergelijkbare ${car.merk}s in veiling</h3>
      <div class="comp-list">${items}</div>
    </div>`;
}

// ══════════════════════════════════════════════════════════════════════════════
// BIEDINGSWAARSCHUWING
// ══════════════════════════════════════════════════════════════════════════════
function checkOutbid() {
  const session = getSession();
  if (!session) return;
  const myBids = JSON.parse(localStorage.getItem('av_bids') || '[]').filter(b => b.userId === session.id);
  myBids.forEach(bid => {
    const car = CARS.find(c => c.id === bid.carId);
    if (!car) return;
    if (car.huidigBod > bid.bedrag) {
      const key = `outbid_notified_${bid.id}`;
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, '1');
        showOutbidAlert(car, bid.bedrag);
        if (isNotifEnabled(car.id)) sendOutbidNotification(car, bid.bedrag);
      }
    }
  });
}

function showOutbidAlert(car, mijnBod) {
  const alert = document.createElement('div');
  alert.className = 'outbid-alert';
  alert.innerHTML = `
    <svg width="20" height="20" fill="none" stroke="#dc2626" stroke-width="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
    <div>
      <strong>Je bent overboden!</strong>
      <div style="font-size:.85rem">Jouw bod van ${fmt(mijnBod)} op <em>${car.merk} ${car.model}</em> is overtroffen. Huidig bod: <strong>${fmt(car.huidigBod)}</strong></div>
    </div>
    <button onclick="openDetail(${car.id});this.parentElement.remove()" style="flex-shrink:0;background:var(--blue);color:#fff;border:none;border-radius:6px;padding:.4rem .8rem;font-size:.82rem;cursor:pointer;font-family:Josefin Sans,sans-serif;font-weight:600">Opnieuw bieden</button>
    <button onclick="this.parentElement.remove()" style="flex-shrink:0;background:none;border:none;font-size:1.1rem;color:#94a3b8;cursor:pointer;padding:0 .25rem">✕</button>`;
  document.body.appendChild(alert);
  setTimeout(() => alert.remove(), 12000);
}

function initSliderTouch() {
  const el = document.getElementById('photoSlider');
  if (!el) return;
  el.addEventListener('touchstart', e => { sliderStartX = e.touches[0].clientX; }, { passive: true });
  el.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - sliderStartX;
    if (Math.abs(dx) > 40) sliderNav(dx < 0 ? 1 : -1);
  }, { passive: true });
}

function generateFakeBids(car) {
  const realBids = JSON.parse(localStorage.getItem('av_bids') || '[]')
    .filter(b => b.carId === car.id)
    .sort((a, b) => b.bedrag - a.bedrag);
  const rows = [];
  realBids.forEach(b => {
    rows.push(`<div class="bid-row" style="background:#eff6ff;border-radius:6px;padding:.3rem .5rem">
      <span class="bidder" style="color:var(--blue);font-weight:700">Jij</span>
      <span style="color:#64748b;font-size:.75rem">${b.datum}</span>
      <span class="bid-val" style="color:var(--blue)">${fmt(b.bedrag)}</span>
    </div>`);
  });
  const realAmts = new Set(realBids.map(b => b.bedrag));
  const names = ['J. de V.','M. B.','K. S.','T. H.','R. P.','A. W.','L. J.','E. K.'];
  let amt = car.huidigBod;
  for (let i = 0; i < Math.min(car.aantalBoden, 6); i++) {
    if (!realAmts.has(amt)) {
      const minsAgo = (i+1) * Math.floor(Math.random()*45+10);
      rows.push(`<div class="bid-row"><span class="bidder">${names[i%names.length]}</span><span style="color:#64748b;font-size:.75rem">${minsAgo}m geleden</span><span class="bid-val">${fmt(amt)}</span></div>`);
    }
    amt -= Math.floor(Math.random()*800+200);
  }
  return rows.join('') || '<div style="color:#64748b;font-size:.85rem;text-align:center;padding:.5rem">Nog geen biedingen</div>';
}

let detailCountdownInterval = null;
function startDetailCountdown(car) {
  if (detailCountdownInterval) clearInterval(detailCountdownInterval);
  detailCountdownInterval = setInterval(() => {
    const t = timeLeft(car.einddatum);
    const totalHours = t.d * 24 + t.h;
    ['cd-d','cd-h','cd-m','cd-s'].forEach((id,i) => {
      const el = document.getElementById(id);
      if (el) el.textContent = pad([t.d,t.h,t.m,t.s][i]);
    });
    // Rode countdown bij < 24 uur
    const cdEl = document.getElementById('detailCountdown');
    if (cdEl) {
      if (totalHours < 24) {
        cdEl.querySelectorAll('.countdown-unit').forEach(u => { u.style.background='#fef2f2'; u.querySelector('.num').style.color='#dc2626'; });
      }
    }
  }, 1000);
}

// ══════════════════════════════════════════════════════════════════════════════
// TIMERS (cards)
// ══════════════════════════════════════════════════════════════════════════════
function startTimers() {
  timers.forEach(clearInterval); timers = [];
  CARS.forEach(car => {
    const iv = setInterval(() => {
      const el = document.getElementById('timer-'+car.id);
      if (!el) { clearInterval(iv); return; }
      const t = timeLeft(car.einddatum);
      const totalH = t.d * 24 + t.h;
      const str = t.d > 0 ? `${t.d}d ${pad(t.h)}u` : `${pad(t.h)}:${pad(t.m)}:${pad(t.s)}`;
      el.innerHTML = `<svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${str}`;
      if (totalH < 24) el.classList.add('timer-red'); else el.classList.remove('timer-red');
    }, 1000);
    timers.push(iv);
  });
}

// ══════════════════════════════════════════════════════════════════════════════
// BID MODAL
// ══════════════════════════════════════════════════════════════════════════════
function openBidModal(id) {
  const session = getSession();
  if (!session) { showToast('Log eerst in om een bod te plaatsen.'); showPage('inloggen'); return; }
  const car = CARS.find(c => c.id === id);
  if (!car) return;
  currentCarId = id;
  document.getElementById('modalTitle').textContent = `Bod op ${car.merk} ${car.model}`;
  document.getElementById('modalSubtitle').textContent = `Huidig hoogste bod: ${fmt(car.huidigBod)}`;
  const minBod = car.huidigBod + 100;
  document.getElementById('bidAmount').value = minBod;
  document.getElementById('bidAmount').min = minBod;
  document.getElementById('bidHelper').textContent = `Minimaal bod: ${fmt(minBod)}`;
  document.getElementById('bidError').textContent = '';
  document.getElementById('bidEmail').value = '';
  document.getElementById('bidModal').classList.add('open');
}
function closeBidModal() { document.getElementById('bidModal').classList.remove('open'); }

function submitBid() {
  const car = CARS.find(c => c.id === currentCarId);
  if (!car) return;
  const amt = Number(document.getElementById('bidAmount').value);
  const email = document.getElementById('bidEmail').value.trim();
  const errEl = document.getElementById('bidError');
  const minBod = car.huidigBod + 100;
  if (amt < minBod) { errEl.textContent = `Bod moet minimaal ${fmt(minBod)} zijn.`; return; }
  if (!email || !email.includes('@')) { errEl.textContent = 'Vul een geldig e-mailadres in.'; return; }
  car.huidigBod = amt; car.aantalBoden++;

  // Save bid to user account if logged in
  const session = getSession();
  if (session) {
    const bids = JSON.parse(localStorage.getItem('av_bids') || '[]');
    bids.push({
      id: Date.now(),
      userId: session.id,
      carId: car.id,
      carTitle: `${car.jaar} ${car.merk} ${car.model}`,
      bedrag: amt,
      datum: new Date().toLocaleDateString('nl-NL', { day:'numeric', month:'long', year:'numeric' })
    });
    localStorage.setItem('av_bids', JSON.stringify(bids));
  }

  closeBidModal();
  const amtEl = document.getElementById('detailBidAmount');
  if (amtEl) amtEl.textContent = fmt(amt);
  const histEl = document.getElementById('bidHistory');
  if (histEl) histEl.innerHTML = `<div class="bid-row" style="background:#f0fdf4;border-radius:4px;padding:.3rem .4rem"><span class="bidder">Jij</span><span style="color:#64748b;font-size:.75rem">zojuist</span><span class="bid-val">${fmt(amt)}</span></div>` + histEl.innerHTML;
  showToast(`Bod van ${fmt(amt)} succesvol uitgebracht!`);
  setTimeout(() => showNotifPrompt(currentCarId), 1200);
}

// ══════════════════════════════════════════════════════════════════════════════
// KENTEKEN CHECK — ECHTE RDW API
// ══════════════════════════════════════════════════════════════════════════════
function formatKenteken(input) {
  let v = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (v.length > 6) v = v.substring(0,6);
  // Auto-format: XX-999-X etc
  if (v.length >= 4) {
    v = v.substring(0,2) + '-' + v.substring(2,5) + (v.length > 5 ? '-' + v.substring(5) : '');
  } else if (v.length >= 2) {
    v = v.substring(0,2) + '-' + v.substring(2);
  }
  input.value = v;
}

async function doKentekenCheck() {
  const raw = document.getElementById('kentekenInput').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (raw.length < 4) { showToast('Voer een geldig kenteken in'); return; }
  const container = document.getElementById('kentekenResult');
  container.innerHTML = '<div class="rdw-loading"><div class="spin-large"></div><p>Gegevens ophalen bij RDW…</p></div>';

  try {
    // Parallel: voertuiggegevens + brandstof + gebreken
    const [voertuigRes, brandstofRes, gebrekenRes] = await Promise.all([
      fetch(`https://opendata.rdw.nl/resource/m9d7-ebf2.json?kenteken=${raw}`),
      fetch(`https://opendata.rdw.nl/resource/8ys7-d773.json?kenteken=${raw}`),
      fetch(`https://opendata.rdw.nl/resource/a34c-vvps.json?kenteken=${raw}`)
    ]);

    const voertuigen = await voertuigRes.json();
    const brandstof = await brandstofRes.json();
    const gebreken = await gebrekenRes.json();

    if (!voertuigen.length) {
      container.innerHTML = `<div class="kenteken-empty" style="padding:3rem"><svg width="48" height="48" fill="none" stroke="#dc2626" stroke-width="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg><p style="color:#dc2626;font-weight:700">Kenteken niet gevonden</p><small>Controleer of het kenteken correct is ingetypt</small></div>`;
      return;
    }

    const v = voertuigen[0];
    const b = brandstof[0] || {};
    const plateFormatted = raw.substring(0,2)+'-'+raw.substring(2,5)+'-'+raw.substring(5);

    // APK status
    const apkDate = v.vervaldatum_apk;
    let apkStatus = 'info', apkText = '-';
    if (apkDate) {
      const apkD = new Date(apkDate.substring(0,4)+'-'+apkDate.substring(4,6)+'-'+apkDate.substring(6,8));
      const now = new Date();
      const daysLeft = Math.ceil((apkD - now) / 86400000);
      apkText = fmtDate(apkDate);
      if (daysLeft < 0) { apkStatus = 'danger'; apkText += ' (VERLOPEN)'; }
      else if (daysLeft < 60) { apkStatus = 'warn'; apkText += ` (nog ${daysLeft} dagen)`; }
      else { apkStatus = 'ok'; }
    }

    // Tellerstand
    const tellerOordeel = v.tellerstandoordeel || '-';
    const tellerClass = tellerOordeel === 'Logisch' ? 'ok' : tellerOordeel === 'Onlogisch' ? 'danger' : 'info';

    // Terugroepactie
    const recall = v.openstaande_terugroepactie_indicator || 'Nee';
    const recallClass = recall === 'Ja' ? 'danger' : 'ok';

    // WAM verzekerd
    const wam = v.wam_verzekerd || '-';
    const wamClass = wam === 'Ja' ? 'ok' : wam === 'Nee' ? 'danger' : 'info';

    // Export
    const exported = v.export_indicator || 'Nee';
    const exportClass = exported === 'Ja' ? 'warn' : 'ok';

    // Gebreken
    let gebrekenHtml = '';
    if (gebreken.length) {
      gebrekenHtml = `
        <div class="rdw-section-title">
          <svg width="18" height="18" fill="none" stroke="#dc2626" stroke-width="2" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          Geconstateerde gebreken (${gebreken.length})
        </div>
        <div class="rdw-card"><div class="rdw-card-body" style="padding:0;overflow-x:auto">
          <table class="gebreken-table">
            <thead><tr><th>Datum</th><th>Gebrek ID</th><th>Aantal</th><th>Keuringsinstantie</th></tr></thead>
            <tbody>${gebreken.slice(0,20).map(g => `<tr>
              <td>${fmtDate(g.meld_datum_door_keuringsinstantie || '')}</td>
              <td><strong>${g.gebrek_identificatie || '-'}</strong></td>
              <td>${g.aantal_gebreken_geconstateerd || '1'}</td>
              <td>${g.soort_erkenning_omschrijving || '-'}</td>
            </tr>`).join('')}</tbody>
          </table>
        </div></div>`;
    }

    // Terugroep alert
    let recallAlert = '';
    if (recall === 'Ja') {
      recallAlert = `<div class="recall-alert">
        <svg width="24" height="24" fill="none" stroke="#dc2626" stroke-width="2" viewBox="0 0 24 24"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        <div><strong>Openstaande terugroepactie!</strong><p>Dit voertuig heeft een openstaande terugroepactie. Neem contact op met de merkdealer voor meer informatie en kosteloos herstel.</p></div>
      </div>`;
    }

    container.innerHTML = `
      ${recallAlert}
      <!-- Hoofd info -->
      <div class="rdw-card">
        <div class="rdw-card-header">
          <h2>${v.merk || '-'} ${v.handelsbenaming || ''}</h2>
          <span class="plate-display">${plateFormatted}</span>
        </div>
        <div class="rdw-card-body">
          <div class="rdw-grid">
            <div class="rdw-item"><small>Merk</small><strong>${v.merk || '-'}</strong></div>
            <div class="rdw-item"><small>Handelsbenaming</small><strong>${v.handelsbenaming || '-'}</strong></div>
            <div class="rdw-item"><small>Voertuigsoort</small><strong>${v.voertuigsoort || '-'}</strong></div>
            <div class="rdw-item"><small>Inrichting</small><strong>${v.inrichting || '-'}</strong></div>
            <div class="rdw-item"><small>Eerste kleur</small><strong>${v.eerste_kleur || '-'}</strong></div>
            <div class="rdw-item"><small>Tweede kleur</small><strong>${v.tweede_kleur || 'Geen'}</strong></div>
            <div class="rdw-item"><small>Eerste toelating</small><strong>${fmtDate(v.datum_eerste_toelating || '')}</strong></div>
            <div class="rdw-item"><small>Eerste tenaamstelling</small><strong>${fmtDate(v.datum_eerste_tenaamstelling_in_nederland || '')}</strong></div>
            <div class="rdw-item"><small>Aantal eigenaren</small><strong style="color:var(--blue);font-size:1.1rem">${v.aantal_eigenaren || 'Onbekend'}</strong></div>
          </div>
        </div>
      </div>

      <!-- Status checks -->
      <div class="rdw-section-title">
        <svg width="18" height="18" fill="none" stroke="#2563EB" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/></svg>
        Status & veiligheid
      </div>
      <div class="rdw-card"><div class="rdw-card-body">
        <div class="rdw-grid">
          <div class="rdw-item"><small>APK geldig tot</small><span class="status-badge ${apkStatus}">${apkText}</span></div>
          <div class="rdw-item"><small>Tellerstandoordeel</small><span class="status-badge ${tellerClass}">${tellerOordeel}</span></div>
          <div class="rdw-item"><small>Terugroepactie</small><span class="status-badge ${recallClass}">${recall === 'Ja' ? 'Ja — openstaand!' : 'Geen openstaande'}</span></div>
          <div class="rdw-item"><small>WAM verzekerd</small><span class="status-badge ${wamClass}">${wam}</span></div>
          <div class="rdw-item"><small>Geëxporteerd</small><span class="status-badge ${exportClass}">${exported}</span></div>
          <div class="rdw-item"><small>Taxi</small><span class="status-badge ${v.taxi_indicator==='Ja'?'warn':'ok'}">${v.taxi_indicator||'Nee'}</span></div>
        </div>
      </div></div>

      <!-- Technische gegevens -->
      <div class="rdw-section-title">
        <svg width="18" height="18" fill="none" stroke="#2563EB" stroke-width="2" viewBox="0 0 24 24"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
        Technische gegevens
      </div>
      <div class="rdw-card"><div class="rdw-card-body">
        <div class="rdw-grid">
          <div class="rdw-item"><small>Cilinders</small><strong>${v.aantal_cilinders || '-'}</strong></div>
          <div class="rdw-item"><small>Cilinderinhoud</small><strong>${v.cilinderinhoud ? v.cilinderinhoud+' cc' : '-'}</strong></div>
          <div class="rdw-item"><small>Massa rijklaar</small><strong>${v.massa_rijklaar ? v.massa_rijklaar+' kg' : '-'}</strong></div>
          <div class="rdw-item"><small>Massa ledig</small><strong>${v.massa_ledig_voertuig ? v.massa_ledig_voertuig+' kg' : '-'}</strong></div>
          <div class="rdw-item"><small>Max. massa</small><strong>${v.toegestane_maximum_massa_voertuig ? v.toegestane_maximum_massa_voertuig+' kg' : '-'}</strong></div>
          <div class="rdw-item"><small>Zitplaatsen</small><strong>${v.aantal_zitplaatsen || '-'}</strong></div>
          <div class="rdw-item"><small>Deuren</small><strong>${v.aantal_deuren || '-'}</strong></div>
          <div class="rdw-item"><small>Wielbasis</small><strong>${v.wielbasis ? v.wielbasis+' cm' : '-'}</strong></div>
          <div class="rdw-item"><small>EU categorie</small><strong>${v.europese_voertuigcategorie || '-'}</strong></div>
          <div class="rdw-item"><small>Typegoedkeuring</small><strong>${v.typegoedkeuringsnummer || '-'}</strong></div>
        </div>
      </div></div>

      <!-- Brandstof & milieu -->
      <div class="rdw-section-title">
        <svg width="18" height="18" fill="none" stroke="#2563EB" stroke-width="2" viewBox="0 0 24 24"><polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        Brandstof & milieu
      </div>
      <div class="rdw-card"><div class="rdw-card-body">
        <div class="rdw-grid">
          <div class="rdw-item"><small>Brandstof</small><strong>${b.brandstof_omschrijving || '-'}</strong></div>
          <div class="rdw-item"><small>Vermogen</small><strong>${b.nettomaximumvermogen ? b.nettomaximumvermogen+' kW' : '-'}</strong></div>
          <div class="rdw-item"><small>CO₂ gecombineerd</small><strong>${b.co2_uitstoot_gecombineerd ? b.co2_uitstoot_gecombineerd+' g/km' : '-'}</strong></div>
          <div class="rdw-item"><small>Verbruik stad</small><strong>${b.brandstofverbruik_stad ? b.brandstofverbruik_stad+' L/100km' : '-'}</strong></div>
          <div class="rdw-item"><small>Verbruik snelweg</small><strong>${b.brandstofverbruik_buiten ? b.brandstofverbruik_buiten+' L/100km' : '-'}</strong></div>
          <div class="rdw-item"><small>Verbruik gecombineerd</small><strong>${b.brandstofverbruik_gecombineerd ? b.brandstofverbruik_gecombineerd+' L/100km' : '-'}</strong></div>
          <div class="rdw-item"><small>Emissienorm</small><strong>${b.uitlaatemissieniveau || '-'}</strong></div>
          <div class="rdw-item"><small>Roetuitstoot</small><strong>${b.roetuitstoot || '-'}</strong></div>
          <div class="rdw-item"><small>Milieuklasse</small><strong>${b.milieuklasse_eg_goedkeuring_licht || v.zuinigheidsclassificatie || '-'}</strong></div>
          <div class="rdw-item"><small>Geluidsniveau stationair</small><strong>${b.geluidsniveau_stationair ? b.geluidsniveau_stationair+' dB' : '-'}</strong></div>
        </div>
      </div></div>

      <!-- Gebreken -->
      ${gebrekenHtml || `
        <div class="rdw-section-title">
          <svg width="18" height="18" fill="none" stroke="#16a34a" stroke-width="2" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4"/><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/></svg>
          Gebreken
        </div>
        <div class="rdw-card"><div class="rdw-card-body" style="text-align:center;padding:2rem;color:#16a34a">
          <svg width="36" height="36" fill="none" stroke="#16a34a" stroke-width="2" viewBox="0 0 24 24" style="margin:0 auto .5rem"><path d="M9 12l2 2 4-4"/><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"/></svg>
          <strong>Geen gebreken geregistreerd</strong>
          <p style="color:#64748b;font-size:.85rem;margin-top:.25rem">Er zijn geen APK-gebreken bekend bij de RDW voor dit voertuig</p>
        </div></div>`}

      <div style="text-align:center;padding:2rem 0;font-size:.82rem;color:#94a3b8">
        Gegevens afkomstig van opendata.rdw.nl — RDW Open Data
      </div>
    `;
  } catch (err) {
    container.innerHTML = `<div class="kenteken-empty" style="padding:3rem"><svg width="48" height="48" fill="none" stroke="#dc2626" stroke-width="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg><p style="color:#dc2626;font-weight:700">Fout bij ophalen gegevens</p><small>Controleer je internetverbinding en probeer het opnieuw</small></div>`;
  }
}

// ══════════════════════════════════════════════════════════════════════════════
// RDW LOOKUP IN FORM (auto plaatsen)
// ══════════════════════════════════════════════════════════════════════════════
let rdwTimeout = null;
function rdwLookup(val) {
  const clean = val.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const el = document.getElementById('rdwResult');
  if (!el) return;
  if (clean.length < 5) {
    el.style.color = '#64748b';
    el.textContent = 'Vul kenteken in voor automatisch ophalen van gegevens';
    return;
  }
  clearTimeout(rdwTimeout);
  rdwTimeout = setTimeout(async () => {
    el.style.color = '#2563EB';
    el.textContent = 'Gegevens ophalen bij RDW…';
    try {
      const res = await fetch(`https://opendata.rdw.nl/resource/m9d7-ebf2.json?kenteken=${clean}`);
      const data = await res.json();
      if (data.length) {
        const v = data[0];
        el.style.color = '#16a34a';
        el.innerHTML = `<strong>Gevonden:</strong> ${v.merk} ${v.handelsbenaming || ''} — ${v.eerste_kleur || ''} — ${fmtDate(v.datum_eerste_toelating||'')}`;
        // Auto-fill form fields
        const merkEl = document.getElementById('fMerk');
        if (merkEl) {
          const merkName = capitalizeFirst(v.merk || '');
          // Try to match brand
          for (const [brand] of Object.entries(BRANDS)) {
            if (brand.toUpperCase() === (v.merk||'').toUpperCase()) {
              merkEl.value = brand;
              populateModels(brand);
              break;
            }
          }
        }
        const jaarEl = document.getElementById('fJaar');
        if (jaarEl && v.datum_eerste_toelating) jaarEl.value = v.datum_eerste_toelating.substring(0,4);
        const kleurEl = document.getElementById('fKleur');
        if (kleurEl && v.eerste_kleur) kleurEl.value = capitalizeFirst(v.eerste_kleur);
        const apkEl = document.getElementById('fApk');
        if (apkEl && v.vervaldatum_apk) {
          const d = v.vervaldatum_apk;
          apkEl.value = d.substring(0,4)+'-'+d.substring(4,6)+'-'+d.substring(6,8);
        }
        setTimeout(updatePrijsschatting, 200);
        // Also get fuel data
        const bRes = await fetch(`https://opendata.rdw.nl/resource/8ys7-d773.json?kenteken=${clean}`);
        const bData = await bRes.json();
        if (bData.length) {
          const b = bData[0];
          const bsEl = document.getElementById('fBrandstof');
          if (bsEl && b.brandstof_omschrijving) {
            const map = {'Benzine':'Benzine','Diesel':'Diesel','Elektriciteit':'Elektrisch','Hybride':'Hybride','LPG':'LPG','CNG':'LPG','Waterstof':'Waterstof'};
            bsEl.value = map[b.brandstof_omschrijving] || '';
          }
        }
      } else {
        el.style.color = '#dc2626';
        el.textContent = 'Kenteken niet gevonden bij RDW';
      }
    } catch {
      el.style.color = '#dc2626';
      el.textContent = 'Fout bij ophalen — controleer je internetverbinding';
    }
  }, 600);
}

function capitalizeFirst(s) {
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

// Prijsschatting op basis van merk, jaar en km
function updatePrijsschatting() {
  const card = document.getElementById('prijsschattingCard');
  const rangeEl = document.getElementById('prijsschattingRange');
  const noteEl = document.getElementById('prijsschattingNote');
  if (!card || !rangeEl) return;
  const merk = document.getElementById('fMerk')?.value || '';
  const jaar = parseInt(document.getElementById('fJaar')?.value) || 0;
  const km = parseInt(document.getElementById('fKm')?.value) || 0;
  if (!merk || !jaar) { card.style.display = 'none'; return; }
  // Simpele schatting op basis van leeftijd, km en merkklasse
  const age = new Date().getFullYear() - jaar;
  const luxeMerken = ['BMW','Mercedes','Audi','Porsche','Volvo','Lexus','Jaguar','Land Rover','Maserati','Tesla'];
  const base = luxeMerken.includes(merk) ? 45000 : 22000;
  const kmF = km > 150000 ? 0.55 : km > 100000 ? 0.7 : km > 50000 ? 0.85 : 1;
  const ageF = Math.max(0.15, 1 - age * 0.08);
  const low = Math.max(500, Math.round(base * ageF * kmF * 0.8 / 100) * 100);
  const high = Math.round(base * ageF * kmF * 1.2 / 100) * 100;
  rangeEl.textContent = `${fmt(low)} — ${fmt(high)}`;
  noteEl.textContent = `Geschat op basis van vergelijkbare ${merk}'s (${jaar}, ${km ? Number(km).toLocaleString('nl-NL')+' km' : 'km onbekend'})`;
  card.style.display = 'flex';
}

// ══════════════════════════════════════════════════════════════════════════════
// BRAND + MODEL DROPDOWNS
// ══════════════════════════════════════════════════════════════════════════════
function populateBrands() {
  const selectors = ['fMerk', 'filterMerk'];
  const sorted = Object.keys(BRANDS).sort();
  selectors.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    const first = el.options[0]; // "Kies merk…" or "Alle merken"
    el.innerHTML = '';
    el.appendChild(first);
    sorted.forEach(brand => {
      const opt = document.createElement('option');
      opt.value = brand;
      opt.textContent = brand;
      el.appendChild(opt);
    });
  });
}

function populateModels(brand) {
  const el = document.getElementById('fModel');
  if (!el) return;
  el.innerHTML = '<option value="">Kies model…</option>';
  const models = BRANDS[brand];
  if (!models) return;
  models.forEach(m => {
    const opt = document.createElement('option');
    opt.value = m;
    opt.textContent = m;
    el.appendChild(opt);
  });
}

// ══════════════════════════════════════════════════════════════════════════════
// FORM SUBMISSION
// ══════════════════════════════════════════════════════════════════════════════
const requiredFields = ['fKenteken','fType','fMerk','fModel','fJaar','fKm','fBrandstof','fTransmissie','fDesc','fStartbod','fDuur','fVoornaam','fAchternaam','fEmail','fTel'];

function submitListing(e) {
  e.preventDefault();
  let valid = true;
  requiredFields.forEach(id => {
    const el = document.getElementById(id);
    const errEl = document.getElementById('err-'+id);
    if (!el) return;
    if (!el.value.trim()) {
      if (errEl) errEl.textContent = 'Dit veld is verplicht.';
      el.classList.add('error');
      if (valid) { el.focus(); valid = false; }
    } else {
      if (errEl) errEl.textContent = '';
      el.classList.remove('error');
    }
  });
  if (uploadedFiles.length < 1) { document.getElementById('err-fFotos').textContent = 'Upload minimaal 1 foto.'; valid = false; }
  else document.getElementById('err-fFotos').textContent = '';
  if (!document.getElementById('fAkkoord').checked) { document.getElementById('err-fAkkoord').textContent = 'Je moet akkoord gaan.'; valid = false; }
  else document.getElementById('err-fAkkoord').textContent = '';
  if (!valid) return;

  document.getElementById('submitText').style.display = 'none';
  document.getElementById('submitSpinner').style.display = 'flex';
  document.getElementById('submitBtn').disabled = true;
  setTimeout(() => {
    document.getElementById('submitBtn').disabled = false;
    document.getElementById('submitText').style.display = '';
    document.getElementById('submitSpinner').style.display = 'none';

    // Save listing to user account if logged in
    const session = getSession();
    if (session) {
      const listings = JSON.parse(localStorage.getItem('av_listings') || '[]');
      const fv = id => (document.getElementById(id)||{}).value || '';
      listings.push({
        id: Date.now(),
        userId: session.id,
        merk: fv('fMerk'), model: fv('fModel'), jaar: fv('fJaar'),
        type: fv('fType'), km: fv('fKm'), brandstof: fv('fBrandstof'),
        startbod: Number(fv('fStartbod')) || 0,
        datum: new Date().toLocaleDateString('nl-NL', { day:'numeric', month:'long', year:'numeric' })
      });
      localStorage.setItem('av_listings', JSON.stringify(listings));
    }

    document.getElementById('plaatsenForm').reset();
    uploadedFiles = [];
    document.getElementById('photoPreviews').innerHTML = '';
    showPage('success');
  }, 1800);
}

// ══════════════════════════════════════════════════════════════════════════════
// PHOTO UPLOAD
// ══════════════════════════════════════════════════════════════════════════════
function handleFiles(files) { Array.from(files).forEach(addFile); }
function handleDrop(e) { e.preventDefault(); document.getElementById('uploadArea').classList.remove('drag'); handleFiles(e.dataTransfer.files); }
function addFile(file) {
  if (!file.type.startsWith('image/')) return;
  if (uploadedFiles.length >= 20) { showToast('Maximaal 20 foto\'s.'); return; }
  uploadedFiles.push(file);
  const reader = new FileReader();
  reader.onload = ev => {
    const idx = uploadedFiles.length - 1;
    const div = document.createElement('div');
    div.className = 'preview-item'; div.id = 'preview-'+idx;
    div.innerHTML = `<img src="${ev.target.result}" alt="preview ${idx+1}"><button type="button" onclick="removePhoto(${idx})" aria-label="Verwijder">✕</button>`;
    document.getElementById('photoPreviews').appendChild(div);
  };
  reader.readAsDataURL(file);
}
function removePhoto(idx) {
  uploadedFiles.splice(idx, 1);
  const el = document.getElementById('preview-'+idx); if (el) el.remove();
  document.querySelectorAll('.preview-item').forEach((el,i) => { el.id = 'preview-'+i; el.querySelector('button').setAttribute('onclick',`removePhoto(${i})`); });
}

// ══════════════════════════════════════════════════════════════════════════════
// FAQ / AUTH / TOAST
// ══════════════════════════════════════════════════════════════════════════════
function toggleFaq(el) { el.classList.toggle('open'); }
function togglePw() { const f = document.getElementById('pwField'); if (f) f.type = f.type === 'password' ? 'text' : 'password'; }
function showToast(msg) {
  const t = document.createElement('div');
  t.style.cssText = 'position:fixed;bottom:1.5rem;left:50%;transform:translateX(-50%);background:#1e293b;color:#fff;padding:.85rem 1.5rem;border-radius:10px;font-size:.9rem;z-index:999;box-shadow:0 4px 24px rgba(0,0,0,.2);max-width:90vw;text-align:center;font-family:Josefin Sans,sans-serif';
  t.setAttribute('role','status'); t.setAttribute('aria-live','polite');
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 4500);
}

// ══════════════════════════════════════════════════════════════════════════════
// AUTH — localStorage-based user system
// ══════════════════════════════════════════════════════════════════════════════

function getUsers() { return JSON.parse(localStorage.getItem('av_users') || '[]'); }
function saveUsers(u) { localStorage.setItem('av_users', JSON.stringify(u)); }
function getSession() { return JSON.parse(localStorage.getItem('av_session') || 'null'); }
function saveSession(u) { localStorage.setItem('av_session', JSON.stringify(u)); }
function clearSession() { localStorage.removeItem('av_session'); }

function updateNav() {
  const session = getSession();
  const loginBtn = document.getElementById('navLoginBtn');
  const accountBtn = document.getElementById('navAccountBtn');
  const mobileLoginBtn = document.getElementById('mobileLoginBtn');
  const mobileAccountBtn = document.getElementById('mobileAccountBtn');
  const mobileLogoutBtn = document.getElementById('mobileLogoutBtn');
  const plaatsenBtn = document.getElementById('navPlaatsenBtn');
  const mobilePlaatsenBtn = document.getElementById('mobilePlaatsenBtn');
  if (session) {
    const initials = ((session.voornaam||'?')[0] + (session.achternaam||'?')[0]).toUpperCase();
    const firstName = session.voornaam || 'Account';
    if (loginBtn) loginBtn.style.display = 'none';
    if (accountBtn) accountBtn.style.display = 'flex';
    const navAvatar = document.getElementById('navAvatar');
    const navName = document.getElementById('navName');
    if (navAvatar) navAvatar.textContent = initials;
    if (navName) navName.textContent = firstName;
    if (mobileLoginBtn) mobileLoginBtn.style.display = 'none';
    if (mobileAccountBtn) mobileAccountBtn.style.display = '';
    if (mobileLogoutBtn) mobileLogoutBtn.style.display = '';
    if (plaatsenBtn) plaatsenBtn.style.display = '';
    if (mobilePlaatsenBtn) mobilePlaatsenBtn.style.display = '';
    // Admin link
    const adminLink = document.getElementById('navAdminBtn');
    const mobileAdminBtn = document.getElementById('mobileAdminBtn');
    if (adminLink) adminLink.style.display = isAdmin() ? '' : 'none';
    if (mobileAdminBtn) mobileAdminBtn.style.display = isAdmin() ? '' : 'none';
  } else {
    if (loginBtn) loginBtn.style.display = '';
    if (accountBtn) accountBtn.style.display = 'none';
    if (mobileLoginBtn) mobileLoginBtn.style.display = '';
    if (mobileAccountBtn) mobileAccountBtn.style.display = 'none';
    if (mobileLogoutBtn) mobileLogoutBtn.style.display = 'none';
    if (plaatsenBtn) plaatsenBtn.style.display = 'none';
    if (mobilePlaatsenBtn) mobilePlaatsenBtn.style.display = 'none';
  }
}

// ── LOGIN ─────────────────────────────────────────────────────────────────────
function doLogin() {
  const email = document.getElementById('loginEmail').value.trim().toLowerCase();
  const pw = document.getElementById('loginPw').value;
  const errEmail = document.getElementById('err-loginEmail');
  const errPw = document.getElementById('err-loginPw');
  const loginError = document.getElementById('loginError');
  let valid = true;

  errEmail.textContent = ''; errPw.textContent = ''; loginError.style.display = 'none';

  if (!email) { errEmail.textContent = 'Vul je e-mailadres in.'; valid = false; }
  if (!pw) { errPw.textContent = 'Vul je wachtwoord in.'; valid = false; }
  if (!valid) return;

  const btn = document.getElementById('loginBtn');
  document.getElementById('loginBtnText').style.display = 'none';
  document.getElementById('loginSpinner').style.display = '';
  btn.disabled = true;

  setTimeout(() => {
    btn.disabled = false;
    document.getElementById('loginBtnText').style.display = '';
    document.getElementById('loginSpinner').style.display = 'none';

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === btoa(pw));
    if (!user) {
      loginError.textContent = 'E-mailadres of wachtwoord is onjuist. Controleer je gegevens en probeer opnieuw.';
      loginError.style.display = 'block';
      return;
    }
    saveSession(user);
    updateNav();
    showPage('home');
    showToast(`Welkom terug, ${user.voornaam}!`);
  }, 900);
}

function doLogout() {
  clearSession();
  updateNav();
  showPage('home');
  showToast('Je bent uitgelogd.');
}

// ── REGISTRATIE ───────────────────────────────────────────────────────────────
let regData = { type: '', voornaam:'', achternaam:'', email:'', tel:'', gebDatum:'', bedrijf:'', kvk:'', btw:'', password:'', straat:'', postcode:'', plaats:'', nieuwsbrief:false };
let verifyCodeValue = '';

function regGotoStap(n) {
  [1,2,3,4].forEach(i => {
    const el = document.getElementById('reg-stap'+i);
    if (el) el.style.display = i===n ? '' : 'none';
  });
  const bars = { 1:'25%', 2:'50%', 3:'75%', 4:'100%' };
  const bar = document.getElementById('regBar');
  if (bar) bar.style.width = bars[n];
  ['rstep1','rstep2','rstep3','rstep4'].forEach((id,i) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.className = 'rs' + (i+1 < n ? ' done' : i+1 === n ? ' active' : '');
  });
}

function selectAccountType(type) {
  regData.type = type;
  document.querySelectorAll('.account-type-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('type-' + type.toLowerCase()).classList.add('selected');
  const zakVelden = document.getElementById('zakelijkVelden');
  if (zakVelden) zakVelden.style.display = type === 'Zakelijk' ? 'flex' : 'none';
  const sub = document.getElementById('stap2Sub');
  if (sub) sub.textContent = type === 'Zakelijk' ? 'Vul je bedrijfsgegevens in' : 'Vul jouw persoonlijke gegevens in';
  setTimeout(() => regGotoStap(2), 150);
}

function regStap2Next() {
  const fields = [
    { id:'rVoornaam', msg:'Vul je voornaam in.' },
    { id:'rAchternaam', msg:'Vul je achternaam in.' },
    { id:'rEmail', msg:'Vul een geldig e-mailadres in.', check: v => v.includes('@') && v.includes('.') },
    { id:'rTel', msg:'Vul je telefoonnummer in.', check: v => v.replace(/\D/g,'').length >= 9 },
    { id:'rGebDatum', msg:'Vul je geboortedatum in.', check: v => { const d = new Date(v); const age = (Date.now()-d)/(365.25*24*3600*1000); return age >= 18; }, msgFail:'Je moet minimaal 18 jaar oud zijn.' }
  ];
  let valid = true;
  fields.forEach(f => {
    const el = document.getElementById(f.id);
    const errEl = document.getElementById('err-'+f.id);
    if (!el||!errEl) return;
    const v = el.value.trim();
    if (!v) { errEl.textContent = f.msg; el.classList.add('error'); if(valid){el.focus();valid=false;} return; }
    if (f.check && !f.check(v)) { errEl.textContent = f.msgFail||f.msg; el.classList.add('error'); if(valid){el.focus();valid=false;} return; }
    errEl.textContent = ''; el.classList.remove('error');
  });

  // Zakelijk checks
  if (regData.type === 'Zakelijk') {
    ['rBedrijf','rKvk'].forEach(id => {
      const el = document.getElementById(id);
      const errEl = document.getElementById('err-'+id);
      if (!el||!errEl) return;
      if (!el.value.trim()) { errEl.textContent = 'Dit veld is verplicht.'; el.classList.add('error'); valid = false; }
      else { errEl.textContent = ''; el.classList.remove('error'); }
    });
  }

  if (!valid) return;

  // Check if email already exists
  const email = document.getElementById('rEmail').value.trim().toLowerCase();
  const exists = getUsers().find(u => u.email === email);
  if (exists) {
    const errEl = document.getElementById('err-rEmail');
    errEl.textContent = 'Dit e-mailadres is al in gebruik. Wil je inloggen?';
    document.getElementById('rEmail').classList.add('error');
    return;
  }

  // Validate ID upload
  if (!validateIdUpload()) { valid = false; }
  // Validate pand bewijs for zakelijk
  if (!validatePandBewijs()) { valid = false; }
  if (!valid) return;

  // Save step 2 data
  regData.voornaam = document.getElementById('rVoornaam').value.trim();
  regData.achternaam = document.getElementById('rAchternaam').value.trim();
  regData.email = email;
  regData.tel = document.getElementById('rTel').value.trim();
  regData.gebDatum = document.getElementById('rGebDatum').value;
  regData.idVerified = true;
  if (regData.type === 'Zakelijk') {
    regData.bedrijf = document.getElementById('rBedrijf').value.trim();
    regData.kvk = document.getElementById('rKvk').value.trim();
    regData.btw = document.getElementById('rBtw').value.trim();
    regData.pandVerified = true;
  }
  regGotoStap(3);
}

function regStap3Next() {
  const pw = document.getElementById('rPw').value;
  const pw2 = document.getElementById('rPw2').value;
  const akkoord = document.getElementById('rVoorwaarden').checked;
  let valid = true;

  document.getElementById('err-rPw').textContent = '';
  document.getElementById('err-rPw2').textContent = '';
  document.getElementById('err-rVoorwaarden').textContent = '';

  if (pw.length < 8) { document.getElementById('err-rPw').textContent = 'Wachtwoord moet minimaal 8 tekens bevatten.'; document.getElementById('rPw').focus(); valid = false; }
  else if (pw !== pw2) { document.getElementById('err-rPw2').textContent = 'Wachtwoorden komen niet overeen.'; valid = false; }
  if (!akkoord) { document.getElementById('err-rVoorwaarden').textContent = 'Je moet akkoord gaan met de voorwaarden.'; valid = false; }
  if (!valid) return;

  regData.password = btoa(pw);
  regData.straat = document.getElementById('rStraat').value.trim();
  regData.postcode = document.getElementById('rPostcode').value.trim();
  regData.plaats = document.getElementById('rPlaats').value.trim();
  regData.nieuwsbrief = document.getElementById('rNieuwsbrief').checked;

  // Generate 6-digit code (demo: always 123456)
  verifyCodeValue = String(Math.floor(100000 + Math.random() * 900000));
  const emailDisplay = document.getElementById('verifyEmailDisplay');
  if (emailDisplay) emailDisplay.textContent = regData.email;
  const codeHint = document.getElementById('codeHint');
  if (codeHint) codeHint.textContent = `Demo: gebruik code ${verifyCodeValue}`;
  ['c1','c2','c3','c4','c5','c6'].forEach(id => { const el = document.getElementById(id); if(el) el.value=''; });
  regGotoStap(4);
  setTimeout(() => { const c1 = document.getElementById('c1'); if(c1) c1.focus(); }, 100);
}

function codeNext(el, nextId) {
  el.value = el.value.replace(/\D/g,'');
  if (el.value && nextId) { const next = document.getElementById(nextId); if(next) next.focus(); }
  // Auto-verify if all filled
  const code = ['c1','c2','c3','c4','c5','c6'].map(id => document.getElementById(id)?.value||'').join('');
  if (code.length === 6) setTimeout(verifyCode, 200);
}
function codePrev(e, el, prevId) {
  if (e.key === 'Backspace' && !el.value && prevId) { const prev = document.getElementById(prevId); if(prev){ prev.focus(); prev.value=''; } }
}

function verifyCode() {
  const code = ['c1','c2','c3','c4','c5','c6'].map(id => document.getElementById(id)?.value||'').join('');
  const errEl = document.getElementById('err-verifyCode');
  if (code !== verifyCodeValue) {
    if (errEl) { errEl.textContent = 'Onjuiste code. Probeer opnieuw.'; errEl.style.display='block'; }
    ['c1','c2','c3','c4','c5','c6'].forEach(id => { const el = document.getElementById(id); if(el){el.style.borderColor='#dc2626'; el.value=''; } });
    setTimeout(() => { document.getElementById('c1')?.focus(); }, 100);
    return;
  }
  if (errEl) errEl.style.display='none';

  // Save user
  const users = getUsers();
  const newUser = { ...regData, id: Date.now(), lidSinds: new Date().toLocaleDateString('nl-NL',{month:'long',year:'numeric'}) };
  users.push(newUser);
  saveUsers(users);
  saveSession(newUser);
  updateNav();

  showPage('account');
  setTimeout(() => loadAccountPage(), 100);
  showToast(`Welkom bij WheelDeal.nl, ${regData.voornaam}! Je account is aangemaakt.`);
  // Reset regData
  regData = { type:'', voornaam:'', achternaam:'', email:'', tel:'', gebDatum:'', bedrijf:'', kvk:'', btw:'', password:'', straat:'', postcode:'', plaats:'', nieuwsbrief:false };
}

function resendCode() {
  verifyCodeValue = String(Math.floor(100000 + Math.random() * 900000));
  const codeHint = document.getElementById('codeHint');
  if (codeHint) codeHint.textContent = `Demo: nieuwe code is ${verifyCodeValue}`;
  showToast('Nieuwe verificatiecode verstuurd!');
}

// ── WACHTWOORD VERGETEN ───────────────────────────────────────────────────────
function doForgotPw(e) {
  e.preventDefault();
  const email = document.getElementById('forgotEmail').value.trim().toLowerCase();
  const errEl = document.getElementById('err-forgotEmail');
  if (!email || !email.includes('@')) { errEl.textContent = 'Vul een geldig e-mailadres in.'; return; }
  errEl.textContent = '';
  document.getElementById('forgotSuccess').style.display = 'block';
}

// ── WACHTWOORD STERKTE ────────────────────────────────────────────────────────
function checkPwStrength(pw) {
  const bar = document.getElementById('pwBar');
  const label = document.getElementById('pwStrengthLabel');
  if (!bar || !label) return;
  let score = 0;
  if (pw.length >= 8) score++;
  if (pw.length >= 12) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  const map = [
    { w:'0%', bg:'#e2e8f0', t:'' },
    { w:'20%', bg:'#ef4444', t:'Zeer zwak' },
    { w:'40%', bg:'#f97316', t:'Zwak' },
    { w:'60%', bg:'#eab308', t:'Matig' },
    { w:'80%', bg:'#22c55e', t:'Sterk' },
    { w:'100%', bg:'#16a34a', t:'Zeer sterk' }
  ];
  const m = map[score] || map[0];
  bar.style.width = m.w; bar.style.background = m.bg;
  label.textContent = m.t; label.style.color = m.bg;
}

// ── TOGGLE PW VISIBILITY ──────────────────────────────────────────────────────
function togglePwId(fieldId, iconId) {
  const f = document.getElementById(fieldId);
  if (f) f.type = f.type === 'password' ? 'text' : 'password';
}
function togglePw() { togglePwId('loginPw','eyeLogin'); }

// ── ACCOUNT PAGE ──────────────────────────────────────────────────────────────
function loadAccountPage() {
  const session = getSession();
  if (!session) { showPage('inloggen'); return; }
  const initials = ((session.voornaam||'?')[0]+(session.achternaam||'?')[0]).toUpperCase();
  const nameEl = document.getElementById('accountName');
  const typeEl = document.getElementById('accountType');
  const avatarEl = document.getElementById('accountAvatar');
  if (nameEl) nameEl.textContent = `${session.voornaam} ${session.achternaam}`;
  if (typeEl) typeEl.textContent = `${session.type||'Particulier'} · Lid sinds ${session.lidSinds||'2025'}`;
  if (avatarEl) avatarEl.textContent = initials;
  // Pre-fill profile form
  ['Voornaam','Achternaam','Email','Tel','Straat','Postcode','Plaats'].forEach(f => {
    const el = document.getElementById('prof'+f);
    if (el) el.value = session[f.toLowerCase()]||session[f.toLowerCase().replace('email','email')]||'';
  });
  const profEmail = document.getElementById('profEmail');
  if (profEmail) profEmail.value = session.email||'';

  // Load user listings, bids & favs
  const myListings = JSON.parse(localStorage.getItem('av_listings') || '[]').filter(l => l.userId === session.id);
  const myBids = JSON.parse(localStorage.getItem('av_bids') || '[]').filter(b => b.userId === session.id);
  const myFavIds = getFavs();

  // Update stats
  const statV = document.getElementById('statVeilingen');
  const statB = document.getElementById('statBiedingen');
  const statF = document.getElementById('statFavorieten');
  if (statV) statV.textContent = myListings.length;
  if (statB) statB.textContent = myBids.length;
  if (statF) statF.textContent = myFavIds.length;

  // Favorieten tab
  const favList = document.getElementById('mijnFavorietenList');
  if (favList) {
    const favCars = myFavIds.map(id => CARS.find(c => c.id === id)).filter(Boolean);
    favList.innerHTML = favCars.length
      ? `<div class="listings-grid">${favCars.map(renderCard).join('')}</div>`
      : '<div class="empty-state"><p>Je hebt nog geen auto\'s opgeslagen als favoriet.</p><button class="btn-primary" onclick="showPage(\'aanbod\')">Bekijk aanbod</button></div>';
    if (favCars.length) startTimers();
  }

  // Recent bekeken in overzicht tab
  const recent = JSON.parse(localStorage.getItem('av_recent') || '[]');
  const recentCars = recent.map(id => CARS.find(c => c.id === id)).filter(Boolean).slice(0, 3);
  const accRecentSection = document.getElementById('accRecentSection');
  const accRecentGrid = document.getElementById('accRecentGrid');
  if (accRecentSection && accRecentGrid) {
    if (recentCars.length) {
      accRecentSection.style.display = '';
      accRecentGrid.innerHTML = recentCars.map(renderCard).join('');
    } else {
      accRecentSection.style.display = 'none';
    }
  }

  // Render mijn veilingen
  const vList = document.getElementById('mijnVeilingenList');
  if (vList) {
    vList.innerHTML = myListings.length
      ? myListings.map((l, i) => {
          const views = 23 + i * 17 + Math.floor(Math.random() * 10);
          const watchers = 3 + i * 4;
          const bids = JSON.parse(localStorage.getItem('av_bids') || '[]').filter(b => b.carId === l.id).length;
          return `
        <div class="my-listing-card" style="flex-direction:column;align-items:stretch;gap:.75rem">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:.5rem">
            <div class="my-listing-info">
              <strong>${l.jaar||''} ${l.merk||''} ${l.model||''}</strong>
              <div class="card-meta" style="margin:.3rem 0;font-size:.82rem">
                <span>${l.type||''}</span><span>${l.brandstof||''}</span>
                <span>${Number(l.km||0).toLocaleString('nl-NL')} km</span>
              </div>
              <div style="font-size:.82rem;color:#64748b">Startbod: <strong style="color:var(--blue)">${fmt(l.startbod)}</strong> · Geplaatst op ${l.datum}</div>
            </div>
            <span class="status-badge info">Actief</span>
          </div>
          <div class="listing-stats-row">
            <div class="listing-stat"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg><span>${views} weergaven</span></div>
            <div class="listing-stat"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg><span>${watchers} volgers</span></div>
            <div class="listing-stat"><svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/></svg><span>${bids} biedingen</span></div>
          </div>
        </div>`;}).join('')
      : '<div class="empty-state"><p>Je hebt nog geen veilingen geplaatst.</p><button class="btn-primary" onclick="showPage(\'plaatsen\')">Auto veilen</button></div>';
  }

  // Render mijn biedingen
  const bList = document.getElementById('mijnBiedingenList');
  if (bList) {
    bList.innerHTML = myBids.length
      ? myBids.map(b => `
        <div class="my-listing-card">
          <div class="my-listing-info">
            <strong>${b.carTitle}</strong>
            <div style="font-size:.82rem;color:#64748b;margin-top:.3rem">Uitgebracht op ${b.datum}</div>
          </div>
          <div style="text-align:right;flex-shrink:0">
            <div style="font-size:1.1rem;font-family:'Cinzel',serif;color:var(--blue);font-weight:700">${fmt(b.bedrag)}</div>
            <span class="status-badge info" style="margin-top:.35rem;display:inline-flex">Actief</span>
          </div>
        </div>`).join('')
      : '<div class="empty-state"><p>Je hebt nog geen biedingen uitgebracht.</p><button class="btn-primary" onclick="showPage(\'aanbod\')">Bekijk aanbod</button></div>';
  }

  // Dealer interesses sectie (alleen voor zakelijk)
  const dealerSection = document.getElementById('dealerInteresseSection');
  if (dealerSection) {
    dealerSection.style.display = (session.type === 'Zakelijk') ? '' : 'none';
    if (session.type === 'Zakelijk') {
      const select = document.getElementById('dealerMerken');
      if (select && select.options.length === 0) {
        Object.keys(BRANDS).sort().forEach(b => {
          const opt = document.createElement('option');
          opt.value = b; opt.textContent = b;
          if ((session.dealerInteresses || []).includes(b)) opt.selected = true;
          select.appendChild(opt);
        });
      }
      // Pre-check types
      const interesses = session.dealerInteresses || [];
      document.querySelectorAll('.dealerTypeCheck').forEach(cb => {
        cb.checked = interesses.includes(cb.value);
      });
    }
  }
}

function saveDealerInteresses() {
  const session = getSession();
  if (!session) return;
  const select = document.getElementById('dealerMerken');
  const merken = select ? Array.from(select.selectedOptions).map(o => o.value) : [];
  const types = Array.from(document.querySelectorAll('.dealerTypeCheck:checked')).map(cb => cb.value);
  session.dealerInteresses = [...merken, ...types];
  saveSession(session);
  // Update in users list
  const users = getUsers();
  const idx = users.findIndex(u => u.id === session.id);
  if (idx >= 0) { users[idx].dealerInteresses = session.dealerInteresses; saveUsers(users); }
  showToast('Dealer voorkeuren opgeslagen! Je ontvangt een e-mail bij nieuwe veilingen die passen.');
}

// ── INFO MODAL ────────────────────────────────────────────────────────────────
const INFO_CONTENT = {
  kosten: { title:'Kosten & tarieven', body:`<p style="color:#475569;line-height:1.8">Plaatsen van een veiling is <strong>volledig gratis</strong>.</p><p style="color:#475569;line-height:1.8;margin-top:.75rem">Bij succesvolle verkoop rekenen wij <strong>1,5% commissie</strong> (min. €50 — max. €2.500) aan de verkoper. Betaling gaat rechtstreeks van koper naar verkoper — alleen de commissie wordt apart gefactureerd. Bieders betalen nooit commissie.</p><p style="color:#475569;line-height:1.8;margin-top:.75rem"><strong>Annuleringskosten:</strong> Bij annulering nadat de reserveprijs is bereikt: 10% van het eindbod (min. €250, max. €2.500).</p>` },
  veiligheid: { title:'Veiligheid', body:`<ul style="color:#475569;line-height:1.9;padding-left:1.25rem"><li>Alle gebruikers worden geverifieerd via ID-upload (voor- en achterkant)</li><li>Zakelijke verkopers moeten hun bedrijfspand verifiëren</li><li>Betaling gaat rechtstreeks — alleen fee naar WheelDeal.nl</li><li>RDW-kentekenverificatie op elk voertuig</li><li>Koopovereenkomst automatisch gegenereerd</li><li>Review-systeem na afloop van veiling</li><li>Annuleringskosten bij niet-nakoming</li></ul>` },
  over: { title:'Over WheelDeal.nl', body:`<p style="color:#475569;line-height:1.8">WheelDeal.nl is opgericht met als doel een eerlijk en transparant alternatief te bieden voor traditionele autohandel. Bied, Win, Rij! — wij geloven dat iedereen recht heeft op een eerlijke prijs — zonder tussenpersoon.</p><p style="color:#475569;line-height:1.8;margin-top:.75rem">Gevestigd in Amsterdam · KVK 87654321</p>` },
  contact: { title:'Contact', body:`<p style="color:#475569;line-height:1.8"><strong>E-mail:</strong> info@wheeldeal.nl<br><strong>Telefoon:</strong> 020 – 123 45 67<br><strong>Bereikbaar:</strong> ma–vr 9:00–17:00</p><p style="color:#475569;line-height:1.8;margin-top:.75rem">Gemiddelde reactietijd: &lt; 2 uur op werkdagen.</p>` },
  pers: { title:'Pers & media', body:`<p style="color:#475569;line-height:1.8">Voor persvragen, interviews of samenwerking kun je contact opnemen via:</p><p style="color:#475569;margin-top:.75rem"><strong>pers@wheeldeal.nl</strong></p>` },
  privacy: { title:'Privacybeleid', body:`<p style="color:#475569;line-height:1.8">WheelDeal.nl verwerkt persoonsgegevens conform de <strong>AVG (GDPR)</strong>. Wij slaan alleen op wat noodzakelijk is voor de dienstverlening. Gegevens worden nooit verkocht aan derden.</p><p style="color:#475569;line-height:1.8;margin-top:.75rem">Recht op inzage, correctie of verwijdering? Mail naar privacy@wheeldeal.nl</p>` },
  cookies: { title:'Cookiebeleid', body:`<p style="color:#475569;line-height:1.8">Wij gebruiken alleen <strong>functionele cookies</strong> die noodzakelijk zijn voor de werking van de website (inlogsessie, voorkeuren). Er worden geen tracking- of advertentiecookies gebruikt.</p>` }
};

function showInfoModal(key) {
  const data = INFO_CONTENT[key];
  if (!data) return;
  const content = document.getElementById('infoModalContent');
  if (content) content.innerHTML = `<h3 style="font-size:1.2rem;margin-bottom:1rem">${data.title}</h3>${data.body}`;
  document.getElementById('infoModal').classList.add('open');
}

function switchTab(btn, tabId) {
  document.querySelectorAll('.acc-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-panel').forEach(p => p.style.display='none');
  btn.classList.add('active');
  const panel = document.getElementById(tabId);
  if (panel) panel.style.display='';
}

function saveProfile(e) {
  e.preventDefault();
  const session = getSession();
  if (!session) return;
  const updated = { ...session,
    voornaam: document.getElementById('profVoornaam').value.trim(),
    achternaam: document.getElementById('profAchternaam').value.trim(),
    email: document.getElementById('profEmail').value.trim().toLowerCase(),
    tel: document.getElementById('profTel').value.trim(),
    straat: document.getElementById('profStraat').value.trim(),
    postcode: document.getElementById('profPostcode').value.trim(),
    plaats: document.getElementById('profPlaats').value.trim()
  };
  // Update in users array
  const users = getUsers();
  const idx = users.findIndex(u => u.id === session.id);
  if (idx !== -1) { users[idx] = updated; saveUsers(users); }
  saveSession(updated);
  updateNav();
  loadAccountPage();
  showToast('Profiel opgeslagen!');
}

// ── VERGELIJKEN ────────────────────────────────────────────────────────────────
let compareIds = [];

function toggleCompare(id, e) {
  e.stopPropagation();
  const idx = compareIds.indexOf(id);
  if (idx === -1) {
    if (compareIds.length >= 3) { showToast('Maximaal 3 auto\'s vergelijken'); return; }
    compareIds.push(id);
    showToast('Toegevoegd aan vergelijking');
  } else {
    compareIds.splice(idx, 1);
  }
  document.querySelectorAll(`.compare-btn[data-id="${id}"]`).forEach(btn => {
    btn.classList.toggle('compare-active', compareIds.includes(id));
  });
  renderCompareBar();
}

function renderCompareBar() {
  const bar = document.getElementById('compareBar');
  if (!bar) return;
  if (!compareIds.length) { bar.classList.remove('open'); return; }
  bar.classList.add('open');
  const cars = compareIds.map(id => CARS.find(c => c.id === id)).filter(Boolean);
  const count = document.getElementById('compareBarCount');
  if (count) count.textContent = `${compareIds.length} auto${compareIds.length !== 1 ? '\'s' : ''} geselecteerd`;
  const list = document.getElementById('compareCarsList');
  if (list) list.innerHTML = cars.map(c =>
    `<div class="compare-bar-car">
      <img src="${c.fotos[0]}" alt="${c.merk}">
      <span>${c.merk} ${c.model}</span>
      <button onclick="toggleCompare(${c.id},event)" class="compare-remove" title="Verwijder">✕</button>
    </div>`
  ).join('');
  const btn = document.getElementById('compareBtn');
  if (btn) btn.disabled = compareIds.length < 2;
}

function openCompareModal() {
  if (compareIds.length < 2) { showToast('Selecteer minimaal 2 auto\'s'); return; }
  const cars = compareIds.map(id => CARS.find(c => c.id === id)).filter(Boolean);
  const specs = [
    ['Huidig bod', c => fmt(c.huidigBod)],
    ['Startbod', c => fmt(c.startbod)],
    ['Bouwjaar', c => c.jaar],
    ['Kilometerstand', c => Number(c.km).toLocaleString('nl-NL') + ' km'],
    ['Brandstof', c => c.brandstof],
    ['Transmissie', c => c.transmissie],
    ['Vermogen', c => c.vermogen],
    ['Type', c => c.type],
    ['Aandrijving', c => c.aandrijving],
    ['Emissienorm', c => c.emissienorm],
    ['Kleur', c => c.kleur || '-'],
    ['APK geldig tot', c => c.apk || '-'],
    ['Locatie', c => c.locatie],
    ['Schade', c => c.schade.includes('Geen') ? '✓ Geen' : '⚠ ' + c.schade],
  ];
  document.getElementById('compareContent').innerHTML = `
    <h3 style="font-family:'Cinzel',serif;margin-bottom:1.25rem;font-size:1.1rem">Auto's vergelijken</h3>
    <div style="overflow-x:auto">
      <table class="compare-table">
        <thead><tr>
          <th style="text-align:left;width:130px">Eigenschap</th>
          ${cars.map(c => `<th>
            <img src="${c.fotos[0]}" style="width:100%;height:75px;object-fit:cover;border-radius:8px;margin-bottom:.5rem">
            <div style="font-size:.85rem;font-weight:700;font-family:'Cinzel',serif">${c.merk} ${c.model}</div>
            <div style="font-size:.75rem;color:#64748b">${c.jaar}</div>
          </th>`).join('')}
        </tr></thead>
        <tbody>
          ${specs.map(([label, fn]) => `<tr>
            <td class="compare-label">${label}</td>
            ${cars.map(c => `<td class="compare-val">${fn(c)}</td>`).join('')}
          </tr>`).join('')}
        </tbody>
      </table>
    </div>
    <div style="display:flex;gap:.75rem;margin-top:1.25rem;flex-wrap:wrap">
      ${cars.map(c => `<button class="btn-primary" style="flex:1;min-width:100px;font-size:.88rem" onclick="document.getElementById('compareModal').classList.remove('open');openDetail(${c.id})">Bekijk ${c.merk} →</button>`).join('')}
    </div>`;
  document.getElementById('compareModal').classList.add('open');
}

function clearCompare() {
  compareIds = [];
  document.querySelectorAll('.compare-btn').forEach(btn => btn.classList.remove('compare-active'));
  renderCompareBar();
}

// ── STARTBOD SLIDER ────────────────────────────────────────────────────────────
function syncStartbod(val) {
  const num = parseInt(val);
  const inp = document.getElementById('fStartbod');
  const disp = document.getElementById('startbodDisplay');
  if (inp) inp.value = num;
  if (disp) disp.textContent = '€ ' + num.toLocaleString('nl-NL');
}

function syncStartbodSlider(val) {
  const num = parseInt(val) || 0;
  const slider = document.getElementById('fStartbodSlider');
  const disp = document.getElementById('startbodDisplay');
  if (slider) slider.value = Math.min(Math.max(num, 500), 75000);
  if (disp) disp.textContent = num > 0 ? '€ ' + num.toLocaleString('nl-NL') : '-';
}

// ── ZOEKFILTER OPSLAAN ─────────────────────────────────────────────────────────
function saveFilters() {
  const obj = {};
  ['filterCat','filterMerk','filterKm','filterJaar','filterStad','filterCo2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) obj[id] = el.value;
  });
  const fp = document.getElementById('filterPrice');
  if (fp) obj.filterPrice = fp.value;
  const fm = document.getElementById('filterMaand');
  if (fm) obj.filterMaand = fm.value;
  localStorage.setItem('av_filters', JSON.stringify(obj));
}

function loadSavedFilters() {
  const saved = JSON.parse(localStorage.getItem('av_filters') || 'null');
  if (!saved) return;
  ['filterCat','filterMerk','filterKm','filterJaar','filterStad','filterCo2'].forEach(id => {
    const el = document.getElementById(id);
    if (el && saved[id] !== undefined) el.value = saved[id];
  });
  if (saved.filterPrice !== undefined) {
    const fp = document.getElementById('filterPrice');
    const pv = document.getElementById('priceVal');
    if (fp) fp.value = saved.filterPrice;
    if (pv) pv.textContent = '€ ' + Number(saved.filterPrice).toLocaleString('nl-NL');
  }
  if (saved.filterMaand !== undefined) {
    const fm = document.getElementById('filterMaand');
    const mv = document.getElementById('maandVal');
    if (fm) fm.value = saved.filterMaand;
    if (mv) mv.textContent = '€ ' + Number(saved.filterMaand).toLocaleString('nl-NL') + '/mnd';
  }
}

// ── OPGESLAGEN ZOEKOPDRACHTEN ──────────────────────────────────────────────────
function saveSearch() {
  const cat = document.getElementById('filterCat')?.value || '';
  const merk = document.getElementById('filterMerk')?.value || '';
  const maxPrice = Number(document.getElementById('filterPrice')?.value || 100000);
  const maxMaand = Number(document.getElementById('filterMaand')?.value || 0);
  if (!cat && !merk && maxPrice >= 100000 && !maxMaand) { showToast('Stel eerst een filter in om op te slaan.'); return; }
  const label = [merk, cat, maxPrice < 100000 ? 'max ' + fmt(maxPrice) : '', maxMaand ? 'max ' + fmt(maxMaand) + '/mnd' : ''].filter(Boolean).join(' · ');
  const searches = JSON.parse(localStorage.getItem('av_searches') || '[]');
  searches.unshift({ id: Date.now(), label, cat, merk, maxPrice, maxMaand, datum: new Date().toLocaleDateString('nl-NL') });
  localStorage.setItem('av_searches', JSON.stringify(searches.slice(0, 5)));
  showToast('Zoekopdracht opgeslagen! We waarschuwen je bij nieuwe matches.');
  renderSavedSearches();
}

function renderSavedSearches() {
  const el = document.getElementById('savedSearchList');
  if (!el) return;
  const searches = JSON.parse(localStorage.getItem('av_searches') || '[]');
  el.innerHTML = searches.length
    ? searches.map(s => `<div class="saved-search-item">
        <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <span>${s.label}</span>
        <button onclick="loadSearch(${s.id})" title="Laad zoekopdracht">↑</button>
        <button onclick="deleteSearch(${s.id})" title="Verwijder">✕</button>
      </div>`).join('')
    : '<div style="color:#64748b;font-size:.8rem">Nog geen opgeslagen zoekopdrachten.</div>';
}

function loadSearch(id) {
  const searches = JSON.parse(localStorage.getItem('av_searches') || '[]');
  const s = searches.find(x => x.id === id);
  if (!s) return;
  const fc = document.getElementById('filterCat'); if (fc) fc.value = s.cat || '';
  const fm2 = document.getElementById('filterMerk'); if (fm2) fm2.value = s.merk || '';
  const fp = document.getElementById('filterPrice');
  if (fp && s.maxPrice) { fp.value = s.maxPrice; const pv = document.getElementById('priceVal'); if(pv) pv.textContent = '€ ' + Number(s.maxPrice).toLocaleString('nl-NL'); }
  renderAanbod();
}

function deleteSearch(id) {
  const searches = JSON.parse(localStorage.getItem('av_searches') || '[]').filter(x => x.id !== id);
  localStorage.setItem('av_searches', JSON.stringify(searches));
  renderSavedSearches();
}

function checkSavedSearchAlert() {
  const searches = JSON.parse(localStorage.getItem('av_searches') || '[]');
  if (!searches.length) return;
  const alert = document.getElementById('searchAlert');
  if (!alert) return;
  const matches = searches.some(s => {
    return CARS.some(c => {
      if (s.cat && c.type !== s.cat) return false;
      if (s.merk && c.merk !== s.merk) return false;
      if (s.maxPrice && c.startbod > s.maxPrice) return false;
      return true;
    });
  });
  if (matches) {
    alert.style.display = 'flex';
    const lbl = document.getElementById('searchAlertLabel');
    if (lbl) lbl.textContent = `${searches.length} opgeslagen zoekopdracht${searches.length > 1 ? 'en' : ''} — nieuwe matches gevonden!`;
  }
}

// ── MISLEIDENDE ADVERTENTIE MELDEN ────────────────────────────────────────────
function meldAdvertentie(carId) {
  const car = CARS.find(c => c.id === carId);
  if (!car) return;
  showToast(`Melding voor ${car.merk} ${car.model} ontvangen. Ons team bekijkt dit binnen 24 uur.`);
  const btn = document.getElementById('meldBtn');
  if (btn) { btn.textContent = 'Gemeld ✓'; btn.disabled = true; btn.style.color = '#16a34a'; }
}

// ══════════════════════════════════════════════════════════════════════════════
// PUSH-NOTIFICATIES
// ══════════════════════════════════════════════════════════════════════════════
function getNotifPrefs() { return JSON.parse(localStorage.getItem('av_notif_prefs') || '{}'); }
function saveNotifPrefs(p) { localStorage.setItem('av_notif_prefs', JSON.stringify(p)); }

function isNotifEnabled(carId) {
  const session = getSession();
  if (!session) return false;
  return getNotifPrefs()[`${session.id}_${carId}`] === true;
}

function enableNotif(carId) {
  const session = getSession();
  if (!session) return;
  const prefs = getNotifPrefs();
  prefs[`${session.id}_${carId}`] = true;
  saveNotifPrefs(prefs);
}

function disableNotif(carId) {
  const session = getSession();
  if (!session) return;
  const prefs = getNotifPrefs();
  delete prefs[`${session.id}_${carId}`];
  saveNotifPrefs(prefs);
}

function toggleNotifPref(carId) {
  const session = getSession();
  if (!session) { showToast('Log in om notificaties in te schakelen.'); return; }
  const toggle = document.getElementById('notifToggle');
  if (!toggle) return;

  if (toggle.checked) {
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission().then(perm => {
        if (perm === 'granted') {
          enableNotif(carId);
          showToast('Push-notificatie ingeschakeld! Je wordt gewaarschuwd als je overboden wordt.');
        } else {
          enableNotif(carId);
          showToast('Browsermelding geblokkeerd — je krijgt in-app notificaties.');
        }
      });
    } else {
      enableNotif(carId);
      showToast('Push-notificatie ingeschakeld!');
    }
  } else {
    disableNotif(carId);
    showToast('Notificatie uitgeschakeld voor deze veiling.');
  }
}

function sendOutbidNotification(car, mijnBod) {
  if ('Notification' in window && Notification.permission === 'granted') {
    const notif = new Notification('Je bent overboden! \u{1F514}', {
      body: `Jouw bod van ${fmt(mijnBod)} op ${car.merk} ${car.model} is overtroffen. Nieuw bod: ${fmt(car.huidigBod)}`,
      icon: car.fotos[0],
      tag: 'outbid-' + car.id,
      requireInteraction: true
    });
    notif.onclick = () => { window.focus(); openDetail(car.id); notif.close(); };
  }
}

function showNotifPrompt(carId) {
  if (isNotifEnabled(carId)) return;
  const session = getSession();
  if (!session) return;
  const existing = document.getElementById('notifPrompt');
  if (existing) existing.remove();
  const prompt = document.createElement('div');
  prompt.id = 'notifPrompt';
  prompt.className = 'notif-prompt';
  prompt.innerHTML = `
    <div class="notif-prompt-inner">
      <div class="notif-prompt-icon">
        <svg width="28" height="28" fill="none" stroke="#2563EB" stroke-width="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
      </div>
      <div class="notif-prompt-text">
        <strong>Push-notificatie aanzetten?</strong>
        <span>Krijg direct een melding als je overboden wordt op deze auto.</span>
      </div>
      <div class="notif-prompt-btns">
        <button class="btn-primary" style="font-size:.82rem;padding:.5rem 1.2rem" onclick="enableNotifFromPrompt(${carId})">Ja, zet aan</button>
        <button style="background:none;border:none;color:#64748b;font-size:.82rem;cursor:pointer;font-family:'Josefin Sans',sans-serif" onclick="dismissNotifPrompt()">Nee bedankt</button>
      </div>
    </div>`;
  document.body.appendChild(prompt);
  setTimeout(() => prompt.classList.add('show'), 50);
  setTimeout(() => dismissNotifPrompt(), 15000);
}

function enableNotifFromPrompt(carId) {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().then(() => {
      enableNotif(carId);
      const toggle = document.getElementById('notifToggle');
      if (toggle) toggle.checked = true;
      showToast('Push-notificatie ingeschakeld!');
    });
  } else {
    enableNotif(carId);
    const toggle = document.getElementById('notifToggle');
    if (toggle) toggle.checked = true;
    showToast('Push-notificatie ingeschakeld!');
  }
  dismissNotifPrompt();
}

function dismissNotifPrompt() {
  const prompt = document.getElementById('notifPrompt');
  if (prompt) { prompt.classList.remove('show'); setTimeout(() => prompt.remove(), 300); }
}

// ══════════════════════════════════════════════════════════════════════════════
// VERGELIJKBARE AUTO'S CARROUSEL (detail page)
// ══════════════════════════════════════════════════════════════════════════════
function renderSimilarCarousel(car) {
  let similar = CARS.filter(c => c.id !== car.id && c.merk === car.merk).slice(0, 6);
  if (similar.length < 3) {
    const extra = CARS.filter(c => c.id !== car.id && c.type === car.type && !similar.find(s => s.id === c.id)).slice(0, 6 - similar.length);
    similar = [...similar, ...extra];
  }
  if (!similar.length) return '';
  const cards = similar.map(c => `
    <div class="similar-card" onclick="openDetail(${c.id})">
      <img src="${c.fotos[0]}" alt="${c.merk} ${c.model}" loading="lazy">
      <div class="similar-card-body">
        <strong>${c.jaar} ${c.merk} ${c.model}</strong>
        <div class="similar-card-meta">${Number(c.km).toLocaleString('nl-NL')} km · ${c.brandstof} · ${c.locatie}</div>
        <div class="similar-card-price">${fmt(c.huidigBod)}</div>
      </div>
    </div>`).join('');
  return `
    <div class="similar-section">
      <h3 style="font-size:1.15rem;margin-bottom:1rem">Vergelijkbare auto's</h3>
      <div class="similar-scroll">${cards}</div>
    </div>`;
}

// ══════════════════════════════════════════════════════════════════════════════
// COOKIE BANNER
// ══════════════════════════════════════════════════════════════════════════════
function acceptCookies() {
  localStorage.setItem('wd_cookies_accepted', '1');
  const banner = document.getElementById('cookieBanner');
  if (banner) {
    banner.style.transition = 'transform .35s ease, opacity .35s ease';
    banner.style.transform = 'translateY(100%)';
    banner.style.opacity = '0';
    setTimeout(() => banner.style.display = 'none', 400);
  }
}
function checkCookieBanner() {
  if (!localStorage.getItem('wd_cookies_accepted')) {
    const banner = document.getElementById('cookieBanner');
    if (banner) banner.style.display = '';
  }
}

// ══════════════════════════════════════════════════════════════════════════════
// SKELETON LOADING
// ══════════════════════════════════════════════════════════════════════════════
function renderSkeletons(count = 6) {
  let html = '';
  for (let i = 0; i < count; i++) {
    html += `
    <div class="skeleton-card">
      <div class="skeleton-img"></div>
      <div class="skeleton-body">
        <div class="skeleton-line w80 h20"></div>
        <div class="skeleton-line w60"></div>
        <div class="skeleton-line w40"></div>
        <div class="skeleton-footer">
          <div class="skeleton-line w40 h20"></div>
          <div class="skeleton-line w40"></div>
        </div>
      </div>
    </div>`;
  }
  return html;
}

// ══════════════════════════════════════════════════════════════════════════════
// MERK/MODEL OVERZICHTSPAGINA
// ══════════════════════════════════════════════════════════════════════════════
function renderMerkenGrid() {
  const grid = document.getElementById('merkenGrid');
  if (!grid) return;
  const brandNames = Object.keys(BRANDS).sort();
  grid.innerHTML = brandNames.map(brand => {
    const count = CARS.filter(c => c.merk === brand).length;
    const initials = brand.split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
    return `
    <div class="merk-card" onclick="showModelOverview('${brand.replace(/'/g, "\\'")}')">
      <div class="merk-card-logo">${initials}</div>
      <strong>${brand}</strong>
      <small>${count} auto${count !== 1 ? "'s" : ''} in veiling</small>
    </div>`;
  }).join('');
}

function filterMerken(query) {
  const cards = document.querySelectorAll('.merk-card');
  const q = query.toLowerCase().trim();
  cards.forEach(card => {
    const name = card.querySelector('strong').textContent.toLowerCase();
    card.style.display = name.includes(q) ? '' : 'none';
  });
}

function showModelOverview(brand) {
  const grid = document.getElementById('merkenGrid');
  const overview = document.getElementById('modelOverview');
  const title = document.getElementById('modelOverviewTitle');
  const modelGrid = document.getElementById('modellenGrid');
  if (!grid || !overview || !modelGrid) return;
  grid.style.display = 'none';
  overview.style.display = '';
  title.textContent = brand;
  const models = BRANDS[brand] || [];
  modelGrid.innerHTML = models.map(model => {
    const count = CARS.filter(c => c.merk === brand && c.model.includes(model)).length;
    return `
    <div class="model-card" onclick="goToModelAanbod('${brand.replace(/'/g, "\\'")}','${model.replace(/'/g, "\\'")}')">
      <strong>${model}</strong>
      <span>${count > 0 ? count + ' beschikbaar' : 'Binnenkort'}</span>
    </div>`;
  }).join('');
}

function goToModelAanbod(brand, model) {
  const merkSel = document.getElementById('filterMerk');
  if (merkSel) merkSel.value = brand;
  showPage('aanbod');
  showToast(`Filter ingesteld op ${brand} ${model}`);
}

// ══════════════════════════════════════════════════════════════════════════════
// FAVORIETEN VERGELIJKEN
// ══════════════════════════════════════════════════════════════════════════════
function renderFavCompare() {
  const el = document.getElementById('favCompareContent');
  if (!el) return;
  const favs = getFavs();
  const favCars = favs.map(id => CARS.find(c => c.id === id)).filter(Boolean);
  if (favCars.length < 2) {
    el.innerHTML = `
      <div class="fav-compare-empty">
        <svg width="48" height="48" fill="none" stroke="#94a3b8" stroke-width="1.5" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        <p>Sla minstens 2 favorieten op om te vergelijken</p>
        <small>Je hebt momenteel ${favCars.length} favoriet${favCars.length !== 1 ? 'en' : ''} opgeslagen.</small>
        <button class="btn-primary" style="margin-top:1.5rem" onclick="showPage('aanbod')">Ga naar aanbod</button>
      </div>`;
    return;
  }

  const specs = ['Merk','Model','Bouwjaar','Kilometerstand','Brandstof','Transmissie','Vermogen','Emissienorm','Kleur','Huidig bod','Aantal boden','Locatie','Verkoper'];
  const getVal = (car, spec) => {
    switch(spec) {
      case 'Merk': return car.merk;
      case 'Model': return car.model;
      case 'Bouwjaar': return car.jaar;
      case 'Kilometerstand': return Number(car.km).toLocaleString('nl-NL') + ' km';
      case 'Brandstof': return car.brandstof;
      case 'Transmissie': return car.transmissie;
      case 'Vermogen': return car.vermogen;
      case 'Emissienorm': return car.emissienorm || '-';
      case 'Kleur': return car.kleur;
      case 'Huidig bod': return fmt(car.huidigBod);
      case 'Aantal boden': return car.aantalBoden;
      case 'Locatie': return car.locatie;
      case 'Verkoper': return car.verkoper;
      default: return '-';
    }
  };

  let html = '<table class="fav-compare-table"><thead><tr><th></th>';
  favCars.forEach(c => {
    html += `<th>
      <img src="${c.fotos[0]}" alt="${c.merk} ${c.model}">
      <strong style="font-size:.88rem;display:block;margin-bottom:.3rem">${c.jaar} ${c.merk} ${c.model}</strong>
      <button class="fav-compare-remove" onclick="toggleFav(${c.id},event);renderFavCompare()">Verwijderen</button>
    </th>`;
  });
  html += '</tr></thead><tbody>';

  specs.forEach(spec => {
    html += '<tr>';
    html += `<td class="fav-compare-label">${spec}</td>`;
    favCars.forEach(c => {
      html += `<td class="fav-compare-val">${getVal(c, spec)}</td>`;
    });
    html += '</tr>';
  });
  html += '</tbody></table>';
  el.innerHTML = html;
}

// ══════════════════════════════════════════════════════════════════════════════
// ADMIN DASHBOARD
// ══════════════════════════════════════════════════════════════════════════════
function isAdmin() {
  const session = getSession();
  return session && session.email === 'admin@wheeldeal.nl';
}

function renderAdminDashboard() {
  if (!isAdmin()) { showPage('home'); showToast('Geen toegang.'); return; }
  const users = getUsers();
  const totalBids = CARS.reduce((s, c) => s + c.aantalBoden, 0);
  const revenue = CARS.reduce((s, c) => s + Math.round(c.huidigBod * 0.015), 0);
  document.getElementById('adminTotalUsers').textContent = users.length;
  document.getElementById('adminTotalCars').textContent = CARS.length;
  document.getElementById('adminTotalBids').textContent = totalBids;
  document.getElementById('adminRevenue').textContent = fmt(revenue);
  renderAdminVeilingen();
  renderAdminUsers();
}

function switchAdminTab(btn, tabId) {
  btn.closest('.section').querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');
  btn.parentElement.querySelectorAll('.acc-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById(tabId).style.display = '';
}

function renderAdminVeilingen() {
  const filter = document.getElementById('adminVeilingFilter')?.value || '';
  const list = document.getElementById('adminVeilingenList');
  if (!list) return;
  let cars = [...CARS];
  if (filter === 'actief') cars = cars.filter(c => new Date(c.einddatum) > new Date());
  if (filter === 'afgelopen') cars = cars.filter(c => new Date(c.einddatum) <= new Date());
  list.innerHTML = cars.map(c => {
    const isActive = new Date(c.einddatum) > new Date();
    return `
    <div class="my-listing-card">
      <div class="my-listing-info">
        <strong>${c.kavelnummer} — ${c.jaar} ${c.merk} ${c.model}</strong>
        <div style="font-size:.82rem;color:#64748b;margin-top:.3rem">
          ${c.verkoper} · ${c.locatie} · ${c.aantalBoden} boden · Huidig: ${fmt(c.huidigBod)}
          · <span class="status-badge ${isActive ? 'ok' : 'info'}">${isActive ? 'Actief' : 'Afgelopen'}</span>
        </div>
      </div>
      <button class="btn-outline" style="font-size:.78rem;padding:.35rem .75rem" onclick="openDetail(${c.id})">Bekijken</button>
    </div>`;
  }).join('');
}

function renderAdminUsers() {
  const list = document.getElementById('adminUsersList');
  const query = (document.getElementById('adminUserSearch')?.value || '').toLowerCase();
  if (!list) return;
  let users = getUsers();
  if (query) users = users.filter(u => `${u.voornaam} ${u.achternaam} ${u.email} ${u.bedrijf||''}`.toLowerCase().includes(query));
  if (!users.length) { list.innerHTML = '<div class="empty-state"><p>Geen gebruikers gevonden.</p></div>'; return; }
  list.innerHTML = users.map(u => `
    <div class="my-listing-card">
      <div style="display:flex;align-items:center;gap:.75rem">
        <div class="nav-avatar">${((u.voornaam||'?')[0]+(u.achternaam||'?')[0]).toUpperCase()}</div>
        <div class="my-listing-info">
          <strong>${u.voornaam} ${u.achternaam}</strong>
          <div style="font-size:.82rem;color:#64748b;margin-top:.2rem">
            ${u.email} · ${u.type||'Particulier'} ${u.bedrijf ? '· '+u.bedrijf : ''} · Lid sinds ${u.lidSinds||'-'}
            ${u.idVerified ? '<span class="status-badge ok" style="font-size:.7rem">ID geverifieerd</span>' : '<span class="status-badge warn" style="font-size:.7rem">ID niet geverifieerd</span>'}
          </div>
        </div>
      </div>
    </div>`).join('');
}

// ══════════════════════════════════════════════════════════════════════════════
// VEILING AFGELOPEN: GEWONNEN MAIL + REVIEW MAIL (simulatie)
// ══════════════════════════════════════════════════════════════════════════════
function checkVeilingAfgelopen() {
  CARS.forEach(car => {
    if (new Date(car.einddatum) <= new Date() && !car._afgehandeld) {
      car._afgehandeld = true;
      const bidderMail = car._winnaar || 'hoogstebieder@voorbeeld.nl';
      console.log(`[WheelDeal] Mail verzonden naar ${bidderMail}: "Gefeliciteerd! Je hebt de veiling op ${car.merk} ${car.model} (${car.kavelnummer}) gewonnen voor ${fmt(car.huidigBod)}. Neem contact op met de verkoper."`);
      console.log(`[WheelDeal] Mail verzonden naar ${car.verkoper}: "Je veiling ${car.kavelnummer} is succesvol afgelopen! Neem contact op met de koper."`);
      // Review mail na 3 dagen (simulatie)
      console.log(`[WheelDeal] Review-mail gepland (3 dagen): "Hoe was je ervaring? Laat een review achter voor ${car.verkoper}"`);
    }
  });
}

// ══════════════════════════════════════════════════════════════════════════════
// DEALER MATCHING (zakelijke gebruikers krijgen mail bij passende auto's)
// ══════════════════════════════════════════════════════════════════════════════
function checkDealerMatching(newCar) {
  const users = getUsers();
  const dealers = users.filter(u => u.type === 'Zakelijk' && u.dealerInteresses);
  dealers.forEach(dealer => {
    const interesses = dealer.dealerInteresses || [];
    if (interesses.includes(newCar.merk) || interesses.includes(newCar.type)) {
      console.log(`[WheelDeal] Dealer-match mail naar ${dealer.email}: "Nieuwe ${newCar.merk} ${newCar.model} in veiling — past bij jouw interesses!"`);
    }
  });
}

// ══════════════════════════════════════════════════════════════════════════════
// ID VERIFICATIE CHECK (bij registratie)
// ══════════════════════════════════════════════════════════════════════════════
function validateIdUpload() {
  const voor = document.getElementById('rIdVoor');
  const achter = document.getElementById('rIdAchter');
  let valid = true;
  const errVoor = document.getElementById('err-rIdVoor');
  const errAchter = document.getElementById('err-rIdAchter');
  if (errVoor) errVoor.textContent = '';
  if (errAchter) errAchter.textContent = '';
  if (voor && !voor.files.length) {
    if (errVoor) errVoor.textContent = 'Upload de voorkant van je ID.';
    valid = false;
  }
  if (achter && !achter.files.length) {
    if (errAchter) errAchter.textContent = 'Upload de achterkant van je ID.';
    valid = false;
  }
  return valid;
}

function validatePandBewijs() {
  if (regData.type !== 'Zakelijk') return true;
  const pand = document.getElementById('rPandBewijs');
  const err = document.getElementById('err-rPandBewijs');
  if (err) err.textContent = '';
  if (pand && !pand.files.length) {
    if (err) err.textContent = 'Upload een bewijs van je bedrijfspand.';
    return false;
  }
  return true;
}

// ══════════════════════════════════════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════════════════════════════════════
populateBrands();
updateNav();
renderHome();
checkCookieBanner();
checkVeilingAfgelopen();
