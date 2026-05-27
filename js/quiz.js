// =========================
// ESCAPE NOW QUIZ
// =========================

const questions = [
  {
    title: "Hvilken stemning søger du?",
    text: "Vælg den vibe, der passer bedst til din ønskede weekend.",
    key: "vibe",
    options: [
      {
        label: "Natur & ro",
        value: "nature",
        icon: "assets/icons/nature.svg",
        description: "Til dig der vil koble af og komme væk fra hverdagen.",
      },
      {
        label: "Eventyr & aktivitet",
        value: "adventure",
        icon: "assets/icons/adventure.svg",
        description: "Til dig der vil opleve noget nyt og aktivt.",
      },
      {
        label: "Byliv & kultur",
        value: "city",
        icon: "assets/icons/city.svg",
        description: "Til dig der vil opleve caféer, mad og kultur.",
      },
      {
        label: "Romantisk getaway",
        value: "romantic",
        icon: "assets/icons/romantic.svg",
        description: "Til jer der vil have nærvær og stemning.",
      },
    ],
  },

  {
    title: "Hvem skal du afsted med?",
    text: "Det hjælper os med at finde en oplevelse, der passer til situationen.",
    key: "company",
    options: [
      {
        label: "Mig selv",
        value: "solo",
        icon: "assets/icons/solo.svg",
        description: "En oplevelse med fokus på frihed og ro.",
      },
      {
        label: "Venner",
        value: "friends",
        icon: "assets/icons/friends.svg",
        description: "Noget socialt, sjovt og mindeværdigt.",
      },
      {
        label: "Partner",
        value: "partner",
        icon: "assets/icons/partner.svg",
        description: "En getaway med nærvær og stemning.",
      },
      {
        label: "Familie",
        value: "family",
        icon: "assets/icons/family.svg",
        description: "En oplevelse hvor alle kan være med.",
      },
    ],
  },

  {
    title: "Hvad er dit budget?",
    text: "Vælg det prisniveau, der passer bedst til din weekend.",
    key: "budget",
    options: [
      {
        label: "Lavt budget",
        value: "low",
        icon: "assets/icons/budget-low.svg",
        description: "Billige eller gratis oplevelser.",
      },
      {
        label: "Mellem budget",
        value: "medium",
        icon: "assets/icons/budget-medium.svg",
        description: "Oplevelser med plads til lidt ekstra.",
      },
      {
        label: "Højt budget",
        value: "high",
        icon: "assets/icons/budget-high.svg",
        description: "Når weekenden godt må føles lidt luksus.",
      },
      {
        label: "Overrask mig",
        value: "any",
        icon: "assets/icons/surprise.svg",
        description: "Budgettet er ikke det vigtigste.",
      },
    ],
  },

  {
    title: "Hvor spontan må oplevelsen være?",
    text: "Skal det være nemt og hurtigt, eller må det kræve lidt planlægning?",
    key: "planning",
    options: [
      {
        label: "Meget spontan",
        value: "spontaneous",
        icon: "assets/icons/spontaneous.svg",
        description: "Noget man kan gøre næsten med det samme.",
      },
      {
        label: "Lidt planlægning",
        value: "planned",
        icon: "assets/icons/planned.svg",
        description: "En oplevelse der kræver lidt forberedelse.",
      },
      {
        label: "Hel weekend",
        value: "weekend",
        icon: "assets/icons/weekend.svg",
        description: "En getaway med overnatning og fuld weekendfølelse.",
      },
      {
        label: "Bare giv mig en idé",
        value: "idea",
        icon: "assets/icons/idea.svg",
        description: "Jeg vil bare inspireres hurtigt.",
      },
    ],
  },
];

// =========================
// STARTVÆRDIER
// =========================

// Holder styr på hvilket spørgsmål brugeren er nået til.
// Starter på spørgsmål nummer 0 (første plads i arrayet)
let currentQuestion = 0;

// Gemmer brugerens valgte svar.
// Oprettes som et tomt objekt og fyldes løbende.
let answers = {};

// =========================
// HENTER HTML-ELEMENTER
// Formål:
// Giver JavaScript adgang til HTML,
// så indhold kan ændres dynamisk.
// =========================

const questionCounter = document.getElementById("questionCounter");

const progressPercent = document.getElementById("progressPercent");

const progressFill = document.getElementById("progressFill");

const questionTitle = document.getElementById("questionTitle");

const questionText = document.getElementById("questionText");

const quizOptions = document.getElementById("quizOptions");

const quizQuestionBox = document.getElementById("quizQuestionBox");

// =========================
// VIS SPØRGSMÅL
// Formål:
// Indsætter spørgsmål og svarmuligheder
// dynamisk i HTML
// =========================

function showQuestion() {
  // Henter det aktuelle spørgsmål
  // ud fra spørgsmålsnummer

  const question = questions[currentQuestion];

  // =========================
  // OPDATERER OVERSKRIFTER
  // =========================

  questionTitle.textContent = question.title;

  questionText.textContent = question.text;

  // =========================
  // SPØRGSMÅLSTÆLLER
  // =========================

  questionCounter.textContent = `Spørgsmål ${currentQuestion + 1}
    af ${questions.length}`;

  // =========================
  // PROGRESSBAR
  // Formål:
  // Viser hvor langt brugeren er
  // =========================

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  // Afrunder procent
  progressPercent.textContent = `${Math.round(progress)}%`;

  // Ændrer bredden visuelt
  progressFill.style.width = `${progress}%`;

  // Tømmer gamle svarmuligheder
  // så de ikke bliver vist igen

  quizOptions.innerHTML = "";

  // =========================
  // OPRETTER SVARKORT
  // =========================

  question.options.forEach((option) => {
    // Opretter ny knap
    const button = document.createElement("button");

    // Tilføjer CSS klasse
    button.classList.add("quiz-option");

    // InnerHTML bruges fordi
    // flere elementer indsættes samtidig

    button.innerHTML = `

    <div class="quiz-option-content">

      <img
      src="${option.icon}"
      alt="${option.label}"
      class="quiz-option-icon"/>

      <h3>
      ${option.label}
      </h3>

      <p>
      ${option.description}
      </p>

    </div>

    `;

    // =========================
    // KLIK PÅ SVAR
    // =========================

    button.addEventListener("click", () => {
      // Gemmer brugerens valg
      answers[question.key] = option.value;

      // Går videre til næste spørgsmål
      nextQuestion();
    });

    // Tilføjer knappen til siden
    quizOptions.appendChild(button);
  });
}

// =========================
// NÆSTE SPØRGSMÅL
// Formål:
// Skifter til næste spørgsmål
// =========================

function nextQuestion() {
  // Går videre til næste spørgsmål
  currentQuestion++;

  // Tjekker om der stadig findes spørgsmål
  if (currentQuestion < questions.length) {
    // Nulstiller animation
    quizQuestionBox.style.animation = "none";

    // Trigger browser repaint
    // bruges for at animation kan genstarte
    quizQuestionBox.offsetHeight;

    // Tilføjer fade animation
    quizQuestionBox.style.animation = "fadeIn 0.35s ease";

    // Viser næste spørgsmål
    showQuestion();
  } else {
    // Hvis ingen spørgsmål er tilbage
    // vises resultat-preview

    showResultPreview();
  }
}

// =========================
// VIS RESULTAT PREVIEW
// Formål:
// Gemmer svar og sender
// brugeren videre
// =========================

function showResultPreview() {
  // Gemmer svar i localStorage
  // så resultatsiden kan hente dem

  localStorage.setItem("escapeAnswers", JSON.stringify(answers));

  // Opdaterer quiz-status

  questionCounter.textContent = "Quiz færdig";

  progressPercent.textContent = "100%";

  progressFill.style.width = "100%";

  // Viser afsluttende besked

  quizQuestionBox.innerHTML = `

    <div class="quiz-result-preview">

      <span class="eyebrow">
      Dit match er klar
      </span>

      <h2>
      Vi har fundet en oplevelse til dig
      </h2>

      <p>

      Baseret på dine svar genererer
      Escape Now et personligt forslag
      til din næste weekendoplevelse.

      </p>

      <a
      href="results.html"
      class="btn-primary">

      Se mit resultat

      </a>

    </div>

  `;
}

// =========================
// STARTER QUIZZEN
// Formål:
// Viser første spørgsmål,
// når siden indlæses
// =========================

showQuestion();
