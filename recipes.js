// ============================================================
// PIZZA DEEG RECEPTEN — HOUTOVEN EDITIE
// Alle recepten zijn specifiek afgestemd op de houtoven.
// minutesBefore = hoeveel minuten VOOR het eetmoment deze stap begint
// ============================================================

const RECIPES = [

  // ─────────────────────────────────────────────────────────
  // 1. NOODDEEG — 2 uur
  // ─────────────────────────────────────────────────────────
  {
    id: 'nood-2u',
    name: 'Nooddeeg',
    subtitle: 'Pizza in 2 uur',
    description: 'Wanneer er geen tijd is voor lange rijstijden. Niet het meest complex van smaak, maar verrassend goed voor een snelle houtoven pizza. Hogere gistdosering zorgt voor een snelle rijs.',
    category: 'snel',
    flourTypes: ['bloem'],
    hydration: 62,
    minHours: 1.5,
    maxHours: 3,
    difficulty: 1,
    servings: 4,
    baseIngredients: {
      flour: 640,
      water: 397,
      salt: 18,
      dryYeast: 4,
      freshYeast: 12,
      oil: 0
    },
    woodOven: {
      temp: '380–430°C',
      bakingTime: '90–120 seconden',
      tips: 'Gebruik iets lagere temperatuur dan bij lang gerezen deeg. De korst wordt minder luchtig maar wel knapperig. Bak niet te donker — bij hogere gistdosering bruint het snel.'
    },
    steps: [
      {
        minutesBefore: 120,
        phase: 'Deeg maken',
        title: 'Meng de ingrediënten',
        duration: 10,
        isPassive: false,
        description: 'Los de gist op in lauwwarm water (niet warmer dan 38°C — dan sterft de gist). Voeg het zout aan de bloem toe en roer door. Voeg het gistwater toe en meng tot een samenhangend deeg.'
      },
      {
        minutesBefore: 110,
        phase: 'Deeg maken',
        title: 'Kneed het deeg',
        duration: 10,
        isPassive: false,
        description: 'Kneed het deeg 8–10 minuten stevig op een bebloemde ondergrond tot het soepel en elastisch is. Het deeg moet terugveren als je er met een vinger in drukt. Voeg weinig extra bloem toe — het deeg mag licht plakkerig zijn.'
      },
      {
        minutesBefore: 100,
        phase: 'Fermentatie',
        title: 'Rijzen op warme plek',
        duration: 60,
        isPassive: true,
        description: 'Doe het deeg in een licht ingevette kom, dek af met huishoudfolie of een vochtige theedoek. Zet op een warme plek (25–30°C, bijv. in een oven op 30°C of naast de verwarming). Laat 60 minuten rijzen totdat het volume verdubbeld is.'
      },
      {
        minutesBefore: 40,
        phase: 'Vormen',
        title: 'Verdeel en vorm bollen',
        duration: 10,
        isPassive: false,
        description: 'Druk het deeg voorzichtig plat (sla de lucht er NIET uit — die wil je bewaren). Verdeel in 4 gelijke stukken van ±160g. Vorm elk stuk tot een strakke bol door het deeg van buiten naar beneden in te vouwen en te draaien op de werkblad.'
      },
      {
        minutesBefore: 30,
        phase: 'Fermentatie',
        title: 'Laatste rust',
        duration: 20,
        isPassive: true,
        description: 'Leg de bollen op een bebloemde plank, dek luchtig af. Laat 20 minuten rusten. Intussen kun je de houtoven verder opstoken en de beleg voorbereiden.'
      },
      {
        minutesBefore: 10,
        phase: 'Bakken',
        title: 'Uitrekken en bakken',
        duration: 10,
        isPassive: false,
        description: 'Druk het deeg plat met je vingers, laat de rand (1.5 cm) intact. Trek het voorzichtig uit tot ca. 28–30 cm. Beleg snel en schuif direct in de houtoven op 380–430°C. Bak 90–120 seconden, draai halverwege voor egale garing.'
      }
    ],
    tags: ['snel', 'makkelijk', 'houtoven', 'tarwebloem']
  },

  // ─────────────────────────────────────────────────────────
  // 2. DEZELFDE-DAG DEEG — 6 uur
  // ─────────────────────────────────────────────────────────
  {
    id: 'snel-6u',
    name: 'Dezelfde-dag Deeg',
    subtitle: '6 uur, vandaag nog pizza',
    description: 'Een solide deeg met 00-bloem voor als je dezelfde dag pizza wilt eten. Door de autolyse en stretch & fold techniek bouw je een mooie glutenstructuur op zonder lang kneden. Geeft een dunne, knapperige korst die prima past bij de houtoven.',
    category: 'dezelfde_dag',
    flourTypes: ['tipo_00_regular'],
    hydration: 63,
    minHours: 5,
    maxHours: 8,
    difficulty: 1,
    servings: 4,
    baseIngredients: {
      flour: 640,
      water: 403,
      salt: 18,
      dryYeast: 2,
      freshYeast: 6,
      oil: 0
    },
    woodOven: {
      temp: '400–450°C',
      bakingTime: '75–90 seconden',
      tips: 'Het deeg heeft genoeg spanning opgebouwd voor een mooie luchtige rand (cornicione). Druk de rand NIET plat bij het uitrollen — die lucht is goud waard. Bij 400–450°C bak je in 75–90 sec een perfecte houtoven pizza.'
    },
    steps: [
      {
        minutesBefore: 360,
        phase: 'Deeg maken',
        title: 'Begin autolyse',
        duration: 10,
        isPassive: false,
        description: 'Meng de bloem met 90% van het water (363g). Roer tot alle bloem bevochtigd is — het deeg hoeft nog niet soepel te zijn. Dek de kom af met folie.'
      },
      {
        minutesBefore: 350,
        phase: 'Deeg maken',
        title: 'Autolyse rusten',
        duration: 30,
        isPassive: true,
        description: 'Laat het deeg 30 minuten afgedekt rusten. De autolyse zorgt ervoor dat de gluten zich vanzelf ontwikkelen — je hebt later minder kneedwerk nodig én de smaak wordt beter.'
      },
      {
        minutesBefore: 320,
        phase: 'Deeg maken',
        title: 'Voeg gist en zout toe',
        duration: 15,
        isPassive: false,
        description: 'Los de gist op in het resterende water (40g). Voeg dit toe aan het deeg. Voeg daarna het zout toe en kneed 10 minuten door — je zult merken dat het deeg veel minder werk nodig heeft dankzij de autolyse. Let op: voeg zout nooit direct bij de gist.'
      },
      {
        minutesBefore: 305,
        phase: 'Fermentatie',
        title: 'Bulk fermentatie + stretch & fold',
        duration: 235,
        isPassive: false,
        description: 'Laat het deeg 4 uur rijzen bij kamertemperatuur (20–22°C). Maak de eerste 2 uur elke 30 minuten een stretch & fold: pak één kant van het deeg, strek het omhoog en vouw het naar het midden. Draai de kom 90° en herhaal (4× per set). Dit versterkt de glutenstructuur.'
      },
      {
        minutesBefore: 70,
        phase: 'Vormen',
        title: 'Deegbollen maken',
        duration: 10,
        isPassive: false,
        description: 'Schraap het deeg voorzichtig uit de kom. Verdeel in 4 porties. Vorm strakke bollen door het deeg van buiten naar binnen te vouwen. Leg op een bebloemde plank of in een bijdoos. Bestuif licht met bloem.'
      },
      {
        minutesBefore: 60,
        phase: 'Fermentatie',
        title: 'Eindproofing',
        duration: 50,
        isPassive: true,
        description: 'Dek de deegbollen af (folie of vochtige doek) en laat nog 50 minuten rusten op kamertemperatuur. Ze moeten merkbaar uitzetten maar mogen niet overrijzen (als ze te snel inzakken bij aanraken, te lang geweest).'
      },
      {
        minutesBefore: 10,
        phase: 'Bakken',
        title: 'Uitrekken en bakken',
        duration: 10,
        isPassive: false,
        description: 'Druk de deegbol plat met je vingers en strek voorzichtig uit tot 28–30 cm. Beleg snel. Bak 75–90 seconden in de houtoven op 400–450°C. Draai halverwege voor gelijkmatige garing.'
      }
    ],
    tags: ['dezelfde dag', '00 bloem', 'makkelijk', 'houtoven', 'autolyse']
  },

  // ─────────────────────────────────────────────────────────
  // 3. MANITOBA BLEND — 8–10 uur
  // ─────────────────────────────────────────────────────────
  {
    id: 'manitoba-10u',
    name: 'Manitoba Blend Deeg',
    subtitle: '8–10 uur, luchtiger & taaier',
    description: 'Manitoba-meel heeft een hoog eiwitgehalte (W380+) waardoor het deeg meer gas kan vasthouden. Het resultaat is een uitzonderlijk luchtige korst met een mooie kauwweerstand. Door 50/50 te blenden met 00-bloem krijg je het beste van beide werelden.',
    category: 'dezelfde_dag',
    flourTypes: ['tipo_00_manitoba', 'tipo_00_regular'],
    hydration: 68,
    minHours: 7,
    maxHours: 12,
    difficulty: 2,
    servings: 4,
    baseIngredients: {
      flour: 640,
      water: 435,
      salt: 18,
      dryYeast: 1,
      freshYeast: 3,
      oil: 0
    },
    woodOven: {
      temp: '420–460°C',
      bakingTime: '70–85 seconden',
      tips: 'Door het Manitoba-meel is het deeg elastischer dan normaal. Als het bij het uitrekken terugveert, dek het dan af en laat het 5 minuten rusten — dan laat het los. Gebruik voldoende semolina of bloem op de pizzaschep.'
    },
    steps: [
      {
        minutesBefore: 600,
        phase: 'Deeg maken',
        title: 'Mix meelsoorten + begin autolyse',
        duration: 15,
        isPassive: false,
        description: 'Meng 320g Manitoba met 320g 00-bloem goed door elkaar. Voeg 80% van het water toe (348g) en meng tot een ruwe massa. Alle bloem moet bevochtigd zijn. Dek af.'
      },
      {
        minutesBefore: 585,
        phase: 'Deeg maken',
        title: 'Autolyse rusten',
        duration: 30,
        isPassive: true,
        description: 'Laat 30 minuten rusten. Manitoba heeft iets meer tijd nodig voor de autolyse door het hogere eiwitgehalte.'
      },
      {
        minutesBefore: 555,
        phase: 'Deeg maken',
        title: 'Gist, zout en rest water',
        duration: 15,
        isPassive: false,
        description: 'Los de gist op in het resterende water (87g). Voeg toe aan het deeg. Voeg daarna het zout toe en kneed 12–15 minuten intensief tot het deeg soepel, glad en elastisch is. Manitoba vraagt iets meer kneedtijd. Test: je kunt het deeg uitrekken tot een bijna doorzichtige laag (windowpane test).'
      },
      {
        minutesBefore: 540,
        phase: 'Fermentatie',
        title: 'Stretch & fold sessies',
        duration: 120,
        isPassive: false,
        description: 'Laat 2 uur rijzen bij kamertemperatuur. Doe elke 30 minuten een set stretch & folds (4× vanuit alle kanten). Na 4 sets (2 uur) is de glutenstructuur sterk opgebouwd en heeft het deeg meer volume.'
      },
      {
        minutesBefore: 420,
        phase: 'Fermentatie',
        title: 'Verdere bulk fermentatie',
        duration: 350,
        isPassive: true,
        description: 'Laat het deeg ongestoord verder rijzen. Bij kamertemperatuur van 20°C duurt dit 5–6 uur. Bij warmere ruimte (24°C+) korter. Het deeg is klaar als het zichtbaar gegroeid is en vol luchtbelletjes zit.'
      },
      {
        minutesBefore: 70,
        phase: 'Vormen',
        title: 'Deegbollen maken',
        duration: 10,
        isPassive: false,
        description: 'Verdeel het deeg in 4 porties. Vorm strakke bollen. Leg op een bebloemde plank of in een bijdoos met deksel.'
      },
      {
        minutesBefore: 60,
        phase: 'Fermentatie',
        title: 'Eindproofing',
        duration: 50,
        isPassive: true,
        description: 'Dek af en laat 50 minuten rusten. De bollen moeten zichtbaar groter worden maar niet overrijzen.'
      },
      {
        minutesBefore: 10,
        phase: 'Bakken',
        title: 'Uitrekken en bakken',
        duration: 10,
        isPassive: false,
        description: 'Als het deeg terugveert bij uitrekken, laat het 5 min rusten. Strek rustig uit. Bak 70–85 seconden op 420–460°C.'
      }
    ],
    tags: ['manitoba', 'luchtiger', 'hoge hydratatie', 'houtoven', 'dezelfde dag']
  },

  // ─────────────────────────────────────────────────────────
  // 4. NAPOLETAANS DEEG — 24 uur (de klassieker)
  // ─────────────────────────────────────────────────────────
  {
    id: 'napoletana-24u',
    name: 'Napoletaans Deeg',
    subtitle: '24 uur koude fermentatie — de klassieker',
    description: 'Het beroemde Napoletaanse pizzadeeg. 24 uur fermentatie geeft een complex aroma, luchtige korst en de typisch licht verkoolde onderkant die zo kenmerkend is voor echte pizza uit de houtoven. Dit recept vereist geduld maar beloont tien keer over.',
    category: 'nacht',
    flourTypes: ['tipo_00_napoletana'],
    hydration: 65,
    minHours: 20,
    maxHours: 28,
    difficulty: 2,
    servings: 6,
    baseIngredients: {
      flour: 960,
      water: 624,
      salt: 27,
      dryYeast: 0.3,
      freshYeast: 0.9,
      oil: 0
    },
    woodOven: {
      temp: '430–480°C',
      bakingTime: '60–90 seconden',
      tips: 'Hoge hitte = korte baktijd. Draai de pizza na 30–45 seconden. De rand mag licht verkolen — dat is authentiek Napoletaans en smaakt fenomenaal! Test de vloertemperatuur: je mag max 3 sec je hand houden op 5 cm boven de vloer.'
    },
    steps: [
      {
        minutesBefore: 1440,
        phase: 'Deeg maken',
        title: 'Voorbereiding & autolyse',
        duration: 20,
        isPassive: false,
        description: 'Gebruik koud water (16–18°C in de zomer, 22°C in de winter — koud water vertraagt de gist voor meer controle). Meng de Napoletana-bloem met 90% van het water (562g) tot alle bloem bevochtigd is. Dek af.'
      },
      {
        minutesBefore: 1420,
        phase: 'Deeg maken',
        title: 'Autolyse rust',
        duration: 30,
        isPassive: true,
        description: 'Laat 30 minuten afgedekt rusten. De autolyse zorgt voor een soepeler deeg zonder extra kneedwerk en verbetert de smaak en structuur aanzienlijk.'
      },
      {
        minutesBefore: 1390,
        phase: 'Deeg maken',
        title: 'Gist en zout toevoegen',
        duration: 15,
        isPassive: false,
        description: 'Los de gist op in het resterende water (62g). Voeg de gistoplossing toe aan het deeg. Kneed 5 minuten. Voeg dan het zout toe en kneed 10–15 minuten door tot het deeg soepel, glad en niet meer plakkerig is. De windowpane test: strek een stukje deeg — je moet het uitrekken tot een bijna doorzichtige laag zonder dat het scheurt.'
      },
      {
        minutesBefore: 1375,
        phase: 'Fermentatie',
        title: 'Bulk fermentatie + stretch & fold',
        duration: 120,
        isPassive: false,
        description: 'Laat het deeg 2 uur rijzen bij kamertemperatuur (20–22°C). Doe na 30, 60 en 90 minuten een set stretch & folds. Na 2 uur zou het deeg 30–50% groter moeten zijn.'
      },
      {
        minutesBefore: 1255,
        phase: 'Fermentatie',
        title: 'Verdere bulk fermentatie',
        duration: 60,
        isPassive: true,
        description: 'Laat het deeg nog 60 minuten ongestoord rusten. Het deeg bouwt verder aan zijn structuur en smaak.'
      },
      {
        minutesBefore: 1195,
        phase: 'Vormen',
        title: 'Verdelen en bollen opdraaien',
        duration: 15,
        isPassive: false,
        description: 'Schraap het deeg op de werkblad (geen extra bloem nodig). Verdeel in 6 porties van ca. 285g. Bol elk stuk op tot een strakke, ronde bol — dit is een kunst op zich. Leg in een afgedekte pizzabakdoos of op een bebloemde plank goed van elkaar af.'
      },
      {
        minutesBefore: 1180,
        phase: 'Fermentatie',
        title: 'Koude retard — in de koelkast',
        duration: 1100,
        isPassive: true,
        description: 'Zet de deegbollen in de koelkast (4–6°C). Bij deze lage temperatuur vertraagt de gist maar stopt niet — er ontwikkelen zich langzaam complexe smaakstoffen (azijnzuur, melkzuur). Laat minimaal 16 uur en maximaal 26 uur koud rijzen.'
      },
      {
        minutesBefore: 80,
        phase: 'Voorbereiding',
        title: 'Deeg uit de koelkast halen',
        duration: 5,
        isPassive: false,
        description: 'Haal de deegbollen 60–90 minuten voor het bakken uit de koelkast. Koud deeg scheurt bij uitrekken en geeft een veel minder goed resultaat — neem hier de tijd voor.'
      },
      {
        minutesBefore: 75,
        phase: 'Fermentatie',
        title: 'Acclimatiseren op kamertemperatuur',
        duration: 65,
        isPassive: true,
        description: 'Laat de deegbollen afgedekt 60–90 minuten op kamertemperatuur komen. Ze zullen iets uitzetten en zachter worden. Perfect acclimatiseren is het geheim achter een makkelijk uitrekbaar deeg.'
      },
      {
        minutesBefore: 30,
        phase: 'Houtoven',
        title: 'Houtoven opstoken',
        duration: 20,
        isPassive: false,
        description: 'Breng de houtoven naar 430–480°C. Schuif het vuur naar de zijkant. De vloer moet goed op temperatuur zijn — niet alleen de lucht. Vloertest: max 3 sec je hand op 5 cm boven de vloer.'
      },
      {
        minutesBefore: 10,
        phase: 'Bakken',
        title: 'Uitrekken en bakken',
        duration: 10,
        isPassive: false,
        description: 'Bestrooi de werkblad licht met bloem of semolina. Druk het deeg plat met je vingertoppen. Beweeg voorzichtig naar buiten, laat een 2 cm rand intact. Leg op je vuist en strek langzaam uit. Beleg snel en schuif in de oven. Bak 60–90 sec, draai na 30–45 sec. De rand moet luchtig zijn met mooie verkoolde plekjes.'
      }
    ],
    tags: ['napoletaans', 'klassiek', 'koude fermentatie', '24 uur', 'houtoven', 'overnight']
  },

  // ─────────────────────────────────────────────────────────
  // 5. MANITOBA 48 UUR — lang & luchtig
  // ─────────────────────────────────────────────────────────
  {
    id: 'manitoba-48u',
    name: 'Manitoba Slow Dough',
    subtitle: '48 uur koude fermentatie',
    description: 'Twee dagen koude fermentatie met Manitoba-meel geeft een uitzonderlijk deeg. Extreem luchtig, complex van smaak, met een knapperige buitenkant en zachte, taaie binnenkant. Voor de serieuze pizzabakker die het verschil wil proeven.',
    category: 'lang',
    flourTypes: ['tipo_00_manitoba'],
    hydration: 70,
    minHours: 40,
    maxHours: 56,
    difficulty: 3,
    servings: 6,
    baseIngredients: {
      flour: 960,
      water: 672,
      salt: 27,
      dryYeast: 0.2,
      freshYeast: 0.6,
      oil: 0
    },
    woodOven: {
      temp: '440–500°C',
      bakingTime: '55–75 seconden',
      tips: 'Manitoba-deeg heeft enorm veel gasbelletjes na 48 uur. Behandel de bollen extreem voorzichtig. Gebruik voldoende semolina op de schep — 70% hydratatie plakt snel. Bij 70% hydratatie vloeit het deeg iets meer uit, wat een iets plattere rand geeft maar een fantastisch krokante bodem.'
    },
    steps: [
      {
        minutesBefore: 2880,
        phase: 'Deeg maken',
        title: 'Voorbereiding + autolyse',
        duration: 20,
        isPassive: false,
        description: 'Gebruik koud water (15–17°C). Meng de Manitoba-bloem met 80% van het water (538g) tot een ruwe massa. Dek af.'
      },
      {
        minutesBefore: 2860,
        phase: 'Deeg maken',
        title: 'Autolyse rust',
        duration: 45,
        isPassive: true,
        description: 'Laat 45 minuten rusten. Manitoba heeft meer autolyse-tijd nodig dan gewone bloem door het hogere eiwitgehalte.'
      },
      {
        minutesBefore: 2815,
        phase: 'Deeg maken',
        title: 'Gist, zout en rest water',
        duration: 20,
        isPassive: false,
        description: 'Los de minieme hoeveelheid gist op in het resterende water (134g). Voeg langzaam toe aan het deeg. Voeg daarna het zout toe. Kneed 15–20 minuten intensief. Bij 70% hydratatie is het deeg plakkeriger dan gewoon — gebruik de slap-and-fold techniek of kneed in de mixer. Het deeg is klaar als het de windowpane test doorstaat.'
      },
      {
        minutesBefore: 2795,
        phase: 'Fermentatie',
        title: 'Bulk fermentatie + stretch & fold',
        duration: 180,
        isPassive: false,
        description: 'Laat 3 uur rijzen bij kamertemperatuur (20°C). Doe elke 30 min een stretch & fold set (eerste 2 uur). Na 3 uur heeft het deeg 40–50% volume gewonnen en een mooie, glanzende structuur.'
      },
      {
        minutesBefore: 2615,
        phase: 'Vormen',
        title: 'Deegbollen — voorzichtig!',
        duration: 10,
        isPassive: false,
        description: 'Bol het deeg op in 6 porties van ca. 275g. Wees VOORZICHTIG — verwijder zo min mogelijk lucht. Leg in een gesloten bijdoos bestrooid met bloem. Bollen mogen elkaar niet raken.'
      },
      {
        minutesBefore: 2605,
        phase: 'Fermentatie',
        title: 'Koude retard 48 uur',
        duration: 2520,
        isPassive: true,
        description: 'Zet in de koelkast bij 4°C. Minimaal 40 uur, maximaal 56 uur. Tijdens deze lange fermentatie ontwikkelt het deeg een rijke, complexe smaak die je niet kunt nabootsen met meer gist of warmte.'
      },
      {
        minutesBefore: 85,
        phase: 'Voorbereiding',
        title: 'Uit de koelkast — voorzichtig!',
        duration: 5,
        isPassive: false,
        description: 'Haal de bollen VOORZICHTIG uit de koelkast. Na 48 uur zijn ze fragiel en vol gasbellen. Behandel ze als rauwe eieren.'
      },
      {
        minutesBefore: 80,
        phase: 'Fermentatie',
        title: 'Acclimatiseren',
        duration: 70,
        isPassive: true,
        description: 'Laat afgedekt 60–90 minuten op kamertemperatuur komen. De bollen zullen zichtbaar uitzetten en zacht en luchtig aanvoelen. Dit is het bewijs van 48 uur goed werk.'
      },
      {
        minutesBefore: 30,
        phase: 'Houtoven',
        title: 'Oven op maximale temperatuur',
        duration: 20,
        isPassive: false,
        description: 'Stook de houtoven naar 440–500°C. Bij dit hoge eiwitgehalte en lange fermentatie heb je hoge hitte nodig voor de perfecte Maillard-reactie en caramelisatie.'
      },
      {
        minutesBefore: 10,
        phase: 'Bakken',
        title: 'Voorzichtig uitrekken en bakken',
        duration: 10,
        isPassive: false,
        description: 'Behandel het deeg ZACHT — het is vol lucht. Gebruik ruim semolina op de schep. Strek langzaam en gelijkmatig uit. Bak 55–75 seconden. De korst krijgt prachtige luchtblazen en een diepe, complexe kleur.'
      }
    ],
    tags: ['manitoba', '48 uur', 'lang', 'hoge hydratatie', 'geavanceerd', 'houtoven']
  },

  // ─────────────────────────────────────────────────────────
  // 6. GOURMET BLEND — 72 uur
  // ─────────────────────────────────────────────────────────
  {
    id: 'blend-72u',
    name: 'Gourmet Blend',
    subtitle: '72 uur — het ultieme pizzadeeg',
    description: 'Napoletana voor de smaak, Manitoba voor de structuur — met 3 dagen koude fermentatie. Dit is het deeg voor wie echt het allerbeste wil. Spectaculaire korst, diepe fermentatiearoma\'s, perfecte textuur. Het deeg dat gasten laat zwijgen.',
    category: 'lang',
    flourTypes: ['tipo_00_napoletana', 'tipo_00_manitoba'],
    hydration: 67,
    minHours: 64,
    maxHours: 80,
    difficulty: 3,
    servings: 6,
    baseIngredients: {
      flour: 960,
      water: 643,
      salt: 27,
      dryYeast: 0.15,
      freshYeast: 0.5,
      oil: 0
    },
    woodOven: {
      temp: '450–490°C',
      bakingTime: '60–75 seconden',
      tips: 'Dit is het deeg waarbij de houtoven echt het verschil maakt. De hoge hitte karamelliseert de suikers uit de 72 uur fermentatie voor een ongeëvenaarde smaak en kleur. Less is more: beleg dit deeg eenvoudig om de smaak te laten spreken.'
    },
    steps: [
      {
        minutesBefore: 4320,
        phase: 'Deeg maken',
        title: 'Meelsoorten mengen + autolyse',
        duration: 20,
        isPassive: false,
        description: 'Meng 672g Napoletana 00 (70%) met 288g Manitoba (30%) goed door elkaar. Voeg 80% van het koude water toe (514g, 15°C) en meng tot een ruwe massa. Dek goed af.'
      },
      {
        minutesBefore: 4300,
        phase: 'Deeg maken',
        title: 'Autolyse — 60 minuten',
        duration: 60,
        isPassive: true,
        description: 'Laat 60 minuten rusten. Voor dit premium deeg nemen we extra tijd voor de autolyse — de gluten ontwikkelen zich optimaal en de blendkwaliteiten worden volledig benut.'
      },
      {
        minutesBefore: 4240,
        phase: 'Deeg maken',
        title: 'Gist, zout en rest water',
        duration: 20,
        isPassive: false,
        description: 'Los de minimale hoeveelheid gist op in het resterende koude water (129g). Voeg toe en kneed 5 minuten. Voeg zout toe en kneed nog 10–15 minuten tot het deeg volledig ontwikkeld is. Voer de windowpane test uit — het deeg moet perfect transparant uitrekken.'
      },
      {
        minutesBefore: 4220,
        phase: 'Fermentatie',
        title: 'Bulk fermentatie — 4 uur',
        duration: 240,
        isPassive: false,
        description: 'Laat 4 uur rijzen bij 20°C. Doe de eerste 2 uur elke 30 minuten een stretch & fold set. Na 4 uur heeft het deeg een mooie, gladde, bellenrijke structuur.'
      },
      {
        minutesBefore: 3980,
        phase: 'Vormen',
        title: 'Deegbollen opdraaien',
        duration: 10,
        isPassive: false,
        description: 'Bol op in 6 porties. Zorg voor een strakke, naadloze bolling. Leg in bijdoos, goed van elkaar.'
      },
      {
        minutesBefore: 3970,
        phase: 'Fermentatie',
        title: '72 uur koude retard',
        duration: 3880,
        isPassive: true,
        description: 'Zet in de koelkast bij 4°C. 72 uur geduld. Het deeg mag 60–80 uur in de koelkast blijven. Haal eerder uit als de bollen te veel zijn uitgegroeid. De lange fermentatie maakt dit deeg onherhaalbaar complex van smaak.'
      },
      {
        minutesBefore: 90,
        phase: 'Voorbereiding',
        title: 'Deeg uit de koelkast',
        duration: 5,
        isPassive: false,
        description: 'Haal de bollen voorzichtig uit de koelkast. Na 72 uur zijn ze enorm luchtig en fragiel. Neem er echt de tijd voor bij het uitschuiven.'
      },
      {
        minutesBefore: 85,
        phase: 'Fermentatie',
        title: 'Acclimatiseren',
        duration: 75,
        isPassive: true,
        description: 'Laat 75–90 minuten afgedekt op kamertemperatuur komen. Bij lange fermentatie is deze stap extra belangrijk. De bollen worden zacht, bolrond en aanvoelend als een wolk.'
      },
      {
        minutesBefore: 30,
        phase: 'Houtoven',
        title: 'Oven maximaal opstoken',
        duration: 20,
        isPassive: false,
        description: 'Stook de houtoven naar 450–490°C. Laat het vuur minstens 2 uur branden voor de vloer écht goed op temperatuur is. Dit deeg verdient een perfect opgestookte oven.'
      },
      {
        minutesBefore: 10,
        phase: 'Bakken',
        title: 'De ultieme pizza',
        duration: 10,
        isPassive: false,
        description: 'Strek voorzichtig uit — dit deeg is extreem beluchtig en gaat vanzelf. Beleg minimalistisch (less is more bij goed deeg!). Bak 60–75 seconden op 450–490°C. Geniet van het resultaat van 72 uur geduld en vakmanschap.'
      }
    ],
    tags: ['blend', 'gourmet', '72 uur', 'ultiem', 'houtoven', 'napoletana', 'manitoba', 'geavanceerd']
  }

]

// Hulpfuncties voor de receptendata
const CATEGORY_INFO = {
  snel:         { label: '⚡ Snel',         sublabel: '< 4 uur',      color: '#E8A23C' },
  dezelfde_dag: { label: '☀️ Dezelfde dag', sublabel: '4–12 uur',     color: '#5C9E6B' },
  nacht:        { label: '🌙 Overnight',    sublabel: '12–28 uur',    color: '#4A7FB5' },
  lang:         { label: '⭐ Lang',          sublabel: '48–72+ uur',   color: '#9B59B6' }
}

const FLOUR_INFO = {

  // ─── Italiaanse meelsoorten ───────────────────────────────
  tipo_00_napoletana: {
    label: 'Napoletana 00',
    short: 'Napoletana',
    group: 'Italiaans',
    emoji: '🇮🇹',
    w: 'W260–280',
    protein: '11,5–12,5%',
    idealFor: '8–48 uur',
    color: '#CE2B37',
    description: 'Dé klassieke Napoletaanse pizzabloem, extra fijn gemalen. Geeft een zacht, luchtig deeg met een lichte bruining in de houtoven. Bekende merken: Caputo Pizzeria (blauw zakje), Caputo Chef\'s Flour, 5 Stagioni.'
  },

  tipo_00_manitoba: {
    label: 'Manitoba (Tipo 00 Forte)',
    short: 'Manitoba',
    group: 'Italiaans',
    emoji: '💪',
    w: 'W350–400+',
    protein: '13–14%',
    idealFor: '24–72+ uur',
    color: '#8B5EB5',
    description: 'Sterk meel met hoog eiwitgehalte — houdt veel CO₂ vast. Ideaal voor lange koude fermentatie. Geeft een buitengewoon luchtige, taaie korst. Merken: Caputo Saccorosso, Caputo Nuvola Super, 5 Stagioni Manitoba.'
  },

  tipo_00_regular: {
    label: 'Tipo 00 (standaard)',
    short: '00 Bloem',
    group: 'Italiaans',
    emoji: '🌾',
    w: 'W180–240',
    protein: '10–11%',
    idealFor: '2–8 uur',
    color: '#D4A840',
    description: 'Gewone Italiaanse 00-bloem, verkrijgbaar in de supermarkt. Fijn gemalen, lage W-waarde. Prima voor korte rijstijden dezelfde dag. Niet ideaal voor lange koude fermentatie — gebruik dan Napoletana of Manitoba.'
  },

  tipo_0: {
    label: 'Tipo 0',
    short: 'Tipo 0',
    group: 'Italiaans',
    emoji: '🍕',
    w: 'W240–280',
    protein: '11–12%',
    idealFor: '6–24 uur',
    color: '#E67E22',
    description: 'Iets grover gemalen dan 00, met meer zemelen. Meer smaak en karakter. Populair voor Romeinse pizza en pinsa romana. Geeft een iets rustiekere korst dan 00, met meer bite in de bodem.'
  },

  semolina: {
    label: 'Semolina (Durumtarwe)',
    short: 'Semolina',
    group: 'Italiaans',
    emoji: '✨',
    w: '—',
    protein: '12–14%',
    idealFor: 'Blend (10–30%)',
    color: '#F5A623',
    description: 'Grof gemalen durumtarwe, geel van kleur. Geeft een knapperige, goudgele korst met een lichtzoete smaak. Gebruik als blend (10–30%) met 00-bloem of als bestuif op de pizzaschep — plakt minder dan gewone bloem.'
  },

  // ─── Nederlandse meelsoorten ─────────────────────────────
  bloem: {
    label: 'Tarwebloem (Patentbloem)',
    short: 'Patentbloem',
    group: 'Nederlands',
    emoji: '🛒',
    w: 'W160–200',
    protein: '9–10,5%',
    idealFor: '1–4 uur',
    color: '#95A5A6',
    description: 'Gewone Nederlandse tarwebloem, overal verkrijgbaar. Laag eiwitgehalte, minder glutenstructuur. Prima voor snelle recepten. Voor langere rijstijden kun je beter broodbloem of Italiaanse 00 gebruiken.'
  },

  broodbloem: {
    label: 'Broodbloem',
    short: 'Broodbloem',
    group: 'Nederlands',
    emoji: '🍞',
    w: 'W250–320',
    protein: '12–13%',
    idealFor: '6–24 uur',
    color: '#8B6914',
    description: 'Hoger eiwitgehalte dan gewone tarwebloem — goede glutenstructuur. Uitstekend alternatief voor Napoletana-bloem als je die niet kunt vinden. Verkrijgbaar bij Albert Heijn, Jumbo, Aldi (Molen Aartje).'
  },

  // ─── Alternatieve meelsoorten ─────────────────────────────
  spelt: {
    label: 'Speltbloem',
    short: 'Spelt',
    group: 'Alternatief',
    emoji: '🌿',
    w: 'W150–200',
    protein: '11–12%',
    idealFor: '4–12 uur (max 50%)',
    color: '#27AE60',
    description: 'Nootachtige, licht zoete smaak. Let op: minder gluten dan tarwe — gebruik maximaal 50% in een blend voor een luchtig deeg. 100% spelt geeft een compacter, fragieler deeg dat makkelijker scheurt bij het uitrekken.'
  },

  volkoren: {
    label: 'Volkoren Tarwebloem',
    short: 'Volkoren',
    group: 'Alternatief',
    emoji: '🌾',
    w: 'W200–260',
    protein: '12–14%',
    idealFor: '6–24 uur (max 30%)',
    color: '#6D4C41',
    description: 'Bevat zemelen en kiemen — meer vezels, smaak en voedingsstoffen. Absorbeert meer water, dus verhoog de hydratatie met 3–5%. Gebruik maximaal 30% in een blend voor een luchtig deeg. Geeft een rustiekere, donkerdere pizzabodem.'
  },

  blend: {
    label: 'Meelblend (mix)',
    short: 'Blend',
    group: 'Mix',
    emoji: '🔀',
    w: 'Varieert',
    protein: 'Varieert',
    idealFor: 'Afhankelijk van blend',
    color: '#9B59B6',
    description: 'Een bewuste mix van meelsoorten. Bijv. Napoletana + Manitoba 70/30 voor gourmet pizza, of 00 + semolina 85/15 voor extra crunch. Door te blenden combineer je de beste eigenschappen van elk meel.'
  }
}

const DIFFICULTY_INFO = [
  null,
  { label: 'Makkelijk',  dots: 1 },
  { label: 'Gemiddeld',  dots: 2 },
  { label: 'Gevorderd',  dots: 3 }
]
