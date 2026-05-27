// =========================
// ESCAPE NOW RESULTS
// =========================

const answers = JSON.parse(localStorage.getItem("escapeAnswers")) || {};

const resultTitle = document.getElementById("resultTitle");
const resultDescription = document.getElementById("resultDescription");
const resultImage = document.getElementById("resultImage");
const resultLocation = document.getElementById("resultLocation");
const resultTags = document.getElementById("resultTags");
const answerSummary = document.getElementById("answerSummary");
const activityGrid = document.getElementById("activityGrid");

const readableAnswers = {
  nature: "Natur & ro",
  adventure: "Eventyr & aktivitet",
  city: "Byliv & kultur",
  romantic: "Romantisk getaway",
  solo: "Alene",
  friends: "Venner",
  partner: "Partner",
  family: "Familie",
  low: "Lavt budget",
  medium: "Mellem budget",
  high: "Højt budget",
  any: "Overrask mig",
  spontaneous: "Meget spontan",
  planned: "Lidt planlægning",
  weekend: "Hel weekend",
  idea: "Bare en idé",
};

const results = [
  {
    match: { vibe: "nature", company: "solo" },
    title: "Solo-ro ved Møns Klint",
    location: "Møns Klint",
    image: "assets/images/nature-solo.webp",
    description:
      "Du matcher med en rolig naturoplevelse med frisk luft, smukke omgivelser og tid til dig selv.",
    tags: ["Natur", "Alene", "Ro"],
    activities: [
      {
        icon: "assets/icons/hiking.svg",
        title: "Vandretur ved klinten",
        text: "Tag en rolig gåtur og oplev følelsen af at komme helt væk.",
      },
      {
        icon: "assets/icons/coffee.svg",
        title: "Caféstop",
        text: "Find et hyggeligt sted og nyd en stille pause.",
      },
      {
        icon: "assets/icons/book.svg",
        title: "Tid til dig selv",
        text: "Brug turen i dit eget tempo uden for mange planer.",
      },
    ],
  },

  {
    match: { vibe: "nature", company: "partner" },
    title: "Naturgetaway ved Stevns Klint",
    location: "Stevns Klint",
    image: "assets/images/nature-partner.webp",
    description:
      "Du matcher med en stemningsfuld naturoplevelse med nærvær, udsigt og tid sammen.",
    tags: ["Natur", "Partner", "Kyst"],
    activities: [
      {
        icon: "assets/icons/sunset.svg",
        title: "Solnedgang ved vandet",
        text: "Nyd udsigten sammen og skab en rolig afslutning på dagen.",
      },
      {
        icon: "assets/icons/dining.svg",
        title: "Middag i nærheden",
        text: "Gør turen mere særlig med en hyggelig middag.",
      },
      {
        icon: "assets/icons/waves.svg",
        title: "Gåtur langs kysten",
        text: "Få frisk luft og tid til samtale.",
      },
    ],
  },

  {
    match: { vibe: "nature", company: "friends" },
    title: "Sheltertur med venner",
    location: "Skov og kyst",
    image: "assets/images/nature-friends.webp",
    description:
      "Du matcher med en enkel og social naturoplevelse, hvor fællesskab, bål og frisk luft er i centrum.",
    tags: ["Natur", "Venner", "Fællesskab"],
    activities: [
      {
        icon: "assets/icons/campfire.svg",
        title: "Bål og hygge",
        text: "Lav mad over bål og skab en afslappet stemning.",
      },
      {
        icon: "assets/icons/hiking.svg",
        title: "Gåtur i området",
        text: "Udforsk naturen sammen uden et stramt program.",
      },
      {
        icon: "assets/icons/camera.svg",
        title: "Fælles minder",
        text: "Tag billeder, grin og gør oplevelsen social.",
      },
    ],
  },

  {
    match: { vibe: "adventure", planning: "spontaneous" },
    title: "Spontan aktiv dagstur",
    location: "Nordsjælland",
    image: "assets/images/adventure-spontaneous.webp",
    description:
      "Du matcher med en aktiv oplevelse, der kan planlægges hurtigt og stadig føles som et eventyr.",
    tags: ["Eventyr", "Spontan", "Aktiv"],
    activities: [
      {
        icon: "assets/icons/flash.svg",
        title: "Vælg aktiviteten samme dag",
        text: "Find noget aktivt, der ikke kræver lang planlægning.",
      },
      {
        icon: "assets/icons/bike.svg",
        title: "Cykeltur",
        text: "Kom ud og oplev nye steder i bevægelse.",
      },
      {
        icon: "assets/icons/coffee.svg",
        title: "Pause undervejs",
        text: "Tilføj et caféstop for at gøre turen mere hyggelig.",
      },
    ],
  },

  {
    match: { vibe: "adventure", planning: "weekend" },
    title: "Outdoor weekend i Silkeborg",
    location: "Silkeborg",
    image: "assets/images/adventure-weekend.webp",
    description:
      "Du matcher med en aktiv weekendoplevelse med vand, natur og plads til at prøve noget nyt.",
    tags: ["Eventyr", "Weekend", "Natur"],
    activities: [
      {
        icon: "assets/icons/kayak.svg",
        title: "Kajaktur",
        text: "Oplev området fra vandet og få en aktiv start på weekenden.",
      },
      {
        icon: "assets/icons/campfire.svg",
        title: "Aften ved bålet",
        text: "Kombinér aktivitet med ro og hygge.",
      },
      {
        icon: "assets/icons/luggage.svg",
        title: "Overnatning",
        text: "Gør oplevelsen til en hel getaway.",
      },
    ],
  },

  {
    match: { vibe: "adventure", budget: "high" },
    title: "Adventure med premium touch",
    location: "Jylland",
    image: "assets/images/adventure-high.webp",
    description:
      "Du matcher med en oplevelse, hvor aktivitet kombineres med komfort, god mad og lidt ekstra luksus.",
    tags: ["Eventyr", "Premium", "Aktivitet"],
    activities: [
      {
        icon: "assets/icons/kayak.svg",
        title: "Aktiv oplevelse",
        text: "Start dagen med kajak, klatring eller outdoor-aktivitet.",
      },
      {
        icon: "assets/icons/sparkles.svg",
        title: "Premium afslutning",
        text: "Tilføj spa, god middag eller hotel.",
      },
      {
        icon: "assets/icons/hotel.svg",
        title: "Getaway",
        text: "Gør oplevelsen mere gennemført med overnatning.",
      },
    ],
  },

  {
    match: { vibe: "city", company: "friends" },
    title: "Aarhus med venner",
    location: "Aarhus",
    image: "assets/images/city-friends.webp",
    description:
      "Du matcher med en social byoplevelse fyldt med mad, kultur, caféer og stemning.",
    tags: ["Byliv", "Venner", "Kultur"],
    activities: [
      {
        icon: "assets/icons/dining.svg",
        title: "Street food",
        text: "Start oplevelsen med mad og social stemning.",
      },
      {
        icon: "assets/icons/museum.svg",
        title: "Museum eller udstilling",
        text: "Få kulturel inspiration uden for meget planlægning.",
      },
      {
        icon: "assets/icons/camera.svg",
        title: "Byoplevelser",
        text: "Gå på opdagelse og skab minder sammen.",
      },
    ],
  },

  {
    match: { vibe: "city", company: "solo" },
    title: "Kulturdag i København",
    location: "København",
    image: "assets/images/city-solo.webp",
    description:
      "Du matcher med en inspirerende byoplevelse, hvor du kan udforske caféer, museer og byrum i dit eget tempo.",
    tags: ["Byliv", "Alene", "Kultur"],
    activities: [
      {
        icon: "assets/icons/coffee.svg",
        title: "Cafébesøg",
        text: "Find et roligt sted og nyd byen i dit eget tempo.",
      },
      {
        icon: "assets/icons/museum.svg",
        title: "Museum",
        text: "Brug dagen på visuel og kulturel inspiration.",
      },
      {
        icon: "assets/icons/shopping.svg",
        title: "Gåtur i byen",
        text: "Udforsk små gader, butikker og stemning.",
      },
    ],
  },

  {
    match: { vibe: "city", company: "partner" },
    title: "Bygetaway med middag",
    location: "Aarhus",
    image: "assets/images/city-partner.webp",
    description:
      "Du matcher med en stemningsfuld byoplevelse med caféer, kultur og middag for to.",
    tags: ["Byliv", "Partner", "Middag"],
    activities: [
      {
        icon: "assets/icons/dining.svg",
        title: "Middag ude",
        text: "Gør aftenen særlig med god mad og hyggelig stemning.",
      },
      {
        icon: "assets/icons/city-night.svg",
        title: "Aftentur i byen",
        text: "Oplev byen, når lyset falder, og tempoet bliver roligere.",
      },
      {
        icon: "assets/icons/hotel.svg",
        title: "Overnatning",
        text: "Forlæng oplevelsen med en nat i byen.",
      },
    ],
  },

  {
    match: { vibe: "romantic", budget: "low" },
    title: "Budgetvenlig date ved vandet",
    location: "Amager Strandpark",
    image: "assets/images/romantic-low.webp",
    description:
      "Du matcher med en romantisk og enkel oplevelse, hvor nærvær betyder mere end budgettet.",
    tags: ["Romantik", "Budgetvenlig", "Kyst"],
    activities: [
      {
        icon: "assets/icons/waves.svg",
        title: "Gåtur ved vandet",
        text: "Skab ro og nærvær uden at bruge mange penge.",
      },
      {
        icon: "assets/icons/picnic.svg",
        title: "Picnic",
        text: "Tag noget simpelt med og gør oplevelsen personlig.",
      },
      {
        icon: "assets/icons/sunset.svg",
        title: "Solnedgang",
        text: "Afslut dagen med udsigt og ro.",
      },
    ],
  },

  {
    match: { vibe: "romantic", budget: "high" },
    title: "Luksus kystgetaway",
    location: "Nordsjælland",
    image: "assets/images/romantic-high.webp",
    description:
      "Du matcher med en eksklusiv getaway med kyst, middag, overnatning og nærvær.",
    tags: ["Romantik", "Luksus", "Getaway"],
    activities: [
      {
        icon: "assets/icons/hotel.svg",
        title: "Kysthotel",
        text: "Book en overnatning med ro og udsigt.",
      },
      {
        icon: "assets/icons/dining.svg",
        title: "Middag",
        text: "Gør oplevelsen særlig med god mad.",
      },
      {
        icon: "assets/icons/sparkles.svg",
        title: "Premium touch",
        text: "Tilføj spa eller ekstra forkælelse.",
      },
    ],
  },

  {
    match: { vibe: "romantic", planning: "weekend" },
    title: "Romantisk weekendophold",
    location: "Fyn",
    image: "assets/images/romantic-weekend.webp",
    description:
      "Du matcher med en romantisk weekendoplevelse, hvor der er tid til både ro, nærvær og oplevelser.",
    tags: ["Romantik", "Weekend", "Nærvær"],
    activities: [
      {
        icon: "assets/icons/luggage.svg",
        title: "Weekendtaske",
        text: "Pak let og gør plads til en rolig weekend væk hjemmefra.",
      },
      {
        icon: "assets/icons/leaf.svg",
        title: "Rolig oplevelse",
        text: "Find en aktivitet med lavt tempo og god stemning.",
      },
      {
        icon: "assets/icons/dining.svg",
        title: "Middag sammen",
        text: "Afslut dagen med nærvær og god mad.",
      },
    ],
  },
];

// =========================
// MATCH-BEREGNING
// Formål:
// Finder det resultat som passer bedst til brugerens svar
// =========================

function getMatchScore(result) {
  // Opretter en variabel der starter på 0 point
  let score = 0;

  // Hvis brugerens valgte stemning matcher
  // gives flest point, da dette er vigtigst
  if (result.match.vibe === answers.vibe) score += 4;

  // Hvis selskab matcher
  // gives lidt færre point
  if (result.match.company === answers.company) score += 3;

  // Budget påvirker også resultatet
  if (result.match.budget === answers.budget) score += 2;

  // Hvor planlagt eller spontan turen skal være
  // påvirker også resultatet
  if (result.match.planning === answers.planning) score += 2;

  // Returnerer den samlede score
  return score;
}

// =========================
// FIND BEDSTE RESULTAT
// Formål:
// Sorterer alle resultater og vælger det bedste
// =========================

function getResult() {
  // [...results]
  // laver en kopi af arrayet
  // så original data ikke ændres

  const sortedResults = [...results].sort((a, b) => {
    // Sammenligner point mellem resultater
    // højeste score kommer først

    return getMatchScore(b) - getMatchScore(a);
  });

  // Returnerer første resultat
  // Hvis ingen findes vælges første objekt som sikkerhed

  return sortedResults[0] || results[0];
}

// =========================
// VIS RESULTAT PÅ SIDEN
// Formål:
// Indsætter alt indhold dynamisk i HTML
// =========================

function renderResult() {
  // Henter brugerens bedste match
  const result = getResult();

  // =========================
  // INDSÆT TEKST OG BILLEDER
  // =========================

  // Ændrer titel på siden
  resultTitle.textContent = result.title;

  // Ændrer beskrivelse
  resultDescription.textContent = result.description;

  // Ændrer billede
  resultImage.src = result.image;

  // Tilføjer alternativ tekst
  // vigtigt for tilgængelighed
  resultImage.alt = result.title;

  // Ændrer lokation
  resultLocation.textContent = result.location;

  // =========================
  // OPRETTER TAGS
  // =========================

  // Tømmer eksisterende tags
  // så der ikke opstår dubletter

  resultTags.innerHTML = "";

  // Gennemgår alle tags i resultatet

  result.tags.forEach((tag) => {
    // Opretter nyt span-element
    const span = document.createElement("span");

    // Tilføjer CSS-klasse
    span.classList.add("result-tag");

    // Indsætter tag-tekst
    span.textContent = tag;

    // Tilføjer elementet til HTML
    resultTags.appendChild(span);
  });

  // =========================
  // VIS BRUGERENS VALG
  // =========================

  answerSummary.innerHTML = "";

  // Gennemgår alle brugerens svar

  Object.keys(answers).forEach((key) => {
    // Opretter listepunkt
    const li = document.createElement("li");

    // Hvis der findes en læsevenlig tekst
    // bruges den
    // ellers bruges original værdi

    li.textContent = readableAnswers[answers[key]] || answers[key];

    // Tilføjer listen til HTML

    answerSummary.appendChild(li);
  });

  // =========================
  // OPRETTER AKTIVITETSKORT
  // =========================

  activityGrid.innerHTML = "";

  // Gennemgår aktiviteterne
  result.activities.forEach((activity) => {
    // Opretter artikel-element
    const card = document.createElement("article");

    // Tilføjer CSS klasse
    card.classList.add("activity-card");

    // innerHTML bruges her
    // fordi flere HTML-elementer indsættes på én gang

    card.innerHTML = `

      <img
      src="${activity.icon}"
      alt="${activity.title}"
      class="activity-icon">

      <h3>
      ${activity.title}
      </h3>

      <p>
      ${activity.text}
      </p>

    `;

    // Tilføjer kort til siden

    activityGrid.appendChild(card);
  });
}

// =========================
// STARTER FUNKTIONEN
// Formål:
// Sørger for at resultatet vises,
// når siden indlæses
// =========================

renderResult();
