// =========================
// ESCAPE NOW GLOBAL JAVASCRIPT
//
// Formål:
// Denne fil indeholder funktioner,
// som bruges på tværs af hele websitet.
//
// Funktionen håndterer:
// - Mobilmenu
// - Aktiv navigation
// - Scroll-indikator
// =========================

// Test i konsollen
// Bruges under udvikling til at kontrollere,
// at JavaScript-filen bliver indlæst korrekt.

console.log("Escape Now loaded");

// =========================
// MOBILNAVIGATION
//
// Formål:
// Gør navigationen responsiv,
// så menuen kan åbnes og lukkes på mobil.
// =========================

// Henter menu-knappen (burger-menu)
const menuToggle = document.getElementById("menuToggle");

// Henter navigationens links
const navLinks = document.getElementById("navLinks");

// Tjekker om elementerne findes.
// Det forhindrer fejl hvis en side
// ikke indeholder disse elementer.

if (menuToggle && navLinks) {
  // Lytter efter klik på menu-knappen

  menuToggle.addEventListener(
    "click",

    function () {
      // Tilføjer eller fjerner CSS-klassen "active"
      //
      // Hvis klassen findes:
      // skjules menuen
      //
      // Hvis klassen ikke findes:
      // vises menuen

      navLinks.classList.toggle("active");
    },
  );
}

// =========================
// AKTIV NAVIGATION
//
// Formål:
// Viser hvilken side brugeren
// befinder sig på.
//
// Giver bedre wayfinding
// og brugeroplevelse (UX)
// =========================

// Henter alle links i navigationen

const navItems = document.querySelectorAll(".nav-links a");

// Henter den nuværende sides URL

const currentUrl = window.location.href;

// Gennemgår alle links

navItems.forEach(function (link) {
  // Gemmer linkets URL
  const linkHref = link.href;

  // Hvis linkets URL matcher
  // den side brugeren er på

  if (currentUrl === linkHref) {
    // Tilføjer aktiv klasse

    link.classList.add("active");
  }
});

// =========================
// SCROLL-INDIKATOR
//
// Formål:
// Giver visuel feedback,
// så brugeren kan se hvor langt
// på siden vedkommende er.
//
// Understøtter navigation
// og overblik.
// =========================

// Henter elementet

const scrollProgress = document.querySelector(".scroll-progress");

// Lytter efter scroll på siden

window.addEventListener(
  "scroll",

  function () {
    // Hvor langt brugeren er scrollet

    const scrollTop = window.scrollY;

    // Samlet højde på siden
    // minus vinduets højde

    const documentHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    // Beregner procentdel

    const scrollPercent = (scrollTop / documentHeight) * 100;

    // Tjekker om elementet findes

    if (scrollProgress) {
      // Ændrer bredden visuelt

      scrollProgress.style.width = scrollPercent + "%";
    }
  },
);
