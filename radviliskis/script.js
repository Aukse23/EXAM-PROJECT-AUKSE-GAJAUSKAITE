// =========================================================
// RADVILIŠKIS IN THREE LIGHTS – small script for every page
// 1. Open / close the language menu in the header
// 2. Switch the page between English and Lithuanian
// 3. Zoom in on the photo next to the photography tips
// =========================================================


// ---------- 1. LANGUAGE MENU ----------

const languageButton = document.querySelector(".language-button");
const languageMenu = document.querySelector(".language-menu");

// Click the button -> show or hide the menu
languageButton.addEventListener("click", function (event) {
  event.stopPropagation(); // stop this click from reaching the page (see below)
  languageMenu.classList.toggle("open");
});

// Click anywhere else on the page -> close the menu
document.addEventListener("click", function () {
  languageMenu.classList.remove("open");
});


// ---------- 2. SWITCHING LANGUAGE ----------
// How it works: all texts are in the HTML twice (lang="en" and lang="lt").
// We only change the lang of the <html> tag – the CSS hides the other one.

function setLanguage(language) {
  document.documentElement.lang = language;

  // Remember the choice, so the next page opens in the same language.
  // (try/catch because some browsers block storage, e.g. private mode)
  try {
    localStorage.setItem("language", language);
  } catch (error) {
    // not a problem – the page just won't remember the choice
  }
}

// The "English" / "Lietuvių" buttons in the menu have data-set-lang="en" / "lt"
document.querySelectorAll("[data-set-lang]").forEach(function (button) {
  button.addEventListener("click", function () {
    setLanguage(button.dataset.setLang);
  });
});

// When a page opens, use the saved language (English if nothing was saved)
let savedLanguage = "en";
try {
  savedLanguage = localStorage.getItem("language") || "en";
} catch (error) {}
setLanguage(savedLanguage);


// ---------- 3. ZOOM IN ON THE TIPS PHOTO ----------
// Click the photo next to the photography tips -> it opens big over the page.
// Click anywhere (or press Esc) -> it closes.
// The big picture comes from the photo's data-full="..." in the HTML.

const tipsPhoto = document.querySelector(".tips-photo");

if (tipsPhoto) { // only stop pages have this photo, the home page doesn't
  // Make the dark background + big image once, and keep it hidden
  const zoomBox = document.createElement("div");
  zoomBox.className = "zoom-box";
  zoomBox.innerHTML = '<img alt=""><span class="zoom-close">&times;</span>';
  document.body.appendChild(zoomBox);

  const bigImage = zoomBox.querySelector("img");

  function openZoom() {
    bigImage.src = tipsPhoto.dataset.full || tipsPhoto.src;
    bigImage.alt = tipsPhoto.alt;
    zoomBox.classList.add("open");
  }

  function closeZoom() {
    zoomBox.classList.remove("open");
  }

  tipsPhoto.tabIndex = 0; // lets keyboard users reach the photo with Tab
  tipsPhoto.addEventListener("click", openZoom);
  tipsPhoto.addEventListener("keydown", function (event) {
    if (event.key === "Enter") openZoom();
  });

  zoomBox.addEventListener("click", closeZoom);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeZoom();
  });
}
