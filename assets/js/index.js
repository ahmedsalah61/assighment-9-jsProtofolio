let htmlBox = document.querySelector("html");
let linksList = document.querySelectorAll(".nav-links a");
let allSections = document.querySelectorAll("section[id]");

let paletteList = [
  { name: "بنفسجي", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
  { name: "أزرق", primary: "#0ea5e9", secondary: "#2563eb", accent: "#38bdf8" },
  { name: "أخضر", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
  { name: "برتقالي", primary: "#f97316", secondary: "#ea580c", accent: "#fb923c" },
  { name: "وردي", primary: "#ec4899", secondary: "#db2777", accent: "#f472b6" },
  { name: "أحمر", primary: "#ef4444", secondary: "#dc2626", accent: "#f87171" },
  { name: "سماوي", primary: "#06b6d4", secondary: "#0891b2", accent: "#22d3ee" },
  { name: "رمادي", primary: "#64748b", secondary: "#475569", accent: "#94a3b8" }
];

let modeBtn = document.getElementById("theme-toggle-button");
let storedMode = localStorage.getItem("portfolioTheme");
let filterTabs = document.querySelectorAll(".portfolio-filter");
let workCards = document.querySelectorAll(".portfolio-item");
let darkFlag = "";

function setPageMode(mode) {
  if (mode === "dark") {
    darkFlag = true;
    htmlBox.classList.add("dark");
    modeBtn.setAttribute("aria-pressed", "true");
  } else {
    darkFlag = false;
    htmlBox.classList.remove("dark");
    modeBtn.setAttribute("aria-pressed", "false");
  }
  localStorage.setItem("portfolioTheme", mode);
}

function flipMode() {
  if (darkFlag === true) {
    setPageMode("light");
  } else {
    setPageMode("dark");
  }
}

modeBtn.addEventListener("click", flipMode);

if (storedMode === "light") {
  setPageMode("light");
} else {
  setPageMode("dark");
}

function markCurrentLink() {
  let scrollTop = window.scrollY + 120;
  let activeSec = "";

  for (let i = 0; i < allSections.length; i++) {
    if (allSections[i].offsetTop <= scrollTop) {
      activeSec = allSections[i].id;
    }
  }

  for (let i = 0; i < linksList.length; i++) {
    linksList[i].classList.remove("active");
    let targetHref = linksList[i].getAttribute("href");
    if (targetHref === "#" + activeSec) {
      linksList[i].classList.add("active");
    }
  }
}

window.addEventListener("scroll", markCurrentLink);
markCurrentLink();

function styleFilterTab(tab, activeState) {
  let activeCls = [
    "active", "bg-linear-to-r", "from-primary", "to-secondary",
    "text-white", "hover:shadow-lg", "hover:shadow-primary/50"
  ];
  let idleCls = [
    "bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300",
    "hover:bg-slate-100", "dark:hover:bg-slate-700", "border",
    "border-slate-300", "dark:border-slate-700"
  ];

  if (activeState) {
    tab.setAttribute("aria-pressed", "true");
    tab.classList.remove(...idleCls);
    tab.classList.add(...activeCls);
  } else {
    tab.setAttribute("aria-pressed", "false");
    tab.classList.remove(...activeCls);
    tab.classList.add(...idleCls);
  }
}

function runWorkFilter(kind) {
  for (let i = 0; i < workCards.length; i++) {
    let cardKind = workCards[i].getAttribute("data-category");
    if (kind === "all" || cardKind === kind) {
      workCards[i].classList.remove("hidden");
    } else {
      workCards[i].classList.add("hidden");
    }
  }
}

function pickFilterTab(clickedTab) {
  for (let i = 0; i < filterTabs.length; i++) {
    let isSame = filterTabs[i] === clickedTab;
    styleFilterTab(filterTabs[i], isSame);
  }
  let kind = clickedTab.getAttribute("data-filter");
  runWorkFilter(kind);
}

for (let i = 0; i < filterTabs.length; i++) {
  let currentTab = filterTabs[i];
  currentTab.addEventListener("click", function () {
    pickFilterTab(currentTab);
  });
}

let reviewSlider = document.getElementById("testimonials-carousel");
let sliderBullets = document.querySelectorAll(".carousel-indicator");
let nextReviewBtn = document.getElementById("next-testimonial");
let prevReviewBtn = document.getElementById("prev-testimonial");
let slidePos = 0;

function maxSlideIdx() {
  return sliderBullets.length - 1;
}

function syncBullets() {
  for (let i = 0; i < sliderBullets.length; i++) {
    sliderBullets[i].classList.remove("bg-accent");
    sliderBullets[i].classList.add("bg-slate-400");
    if (i === slidePos) {
      sliderBullets[i].classList.remove("bg-slate-400");
      sliderBullets[i].classList.add("bg-accent");
    }
  }
}

function shiftSlider() {
  reviewSlider.setAttribute(
    "style",
    "transform: translateX(calc(var(--carousel-step) * " + slidePos + "))"
  );
  syncBullets();
}

function nextReview() {
  slidePos = slidePos < maxSlideIdx() ? slidePos + 1 : 0;
  shiftSlider();
}

function prevReview() {
  slidePos = slidePos > 0 ? slidePos - 1 : maxSlideIdx();
  shiftSlider();
}

nextReviewBtn.addEventListener("click", nextReview);
prevReviewBtn.addEventListener("click", prevReview);

for (let i = 0; i < sliderBullets.length; i++) {
  let dotIdx = i;
  sliderBullets[i].addEventListener("click", function () {
    slidePos = dotIdx;
    shiftSlider();
  });
}

shiftSlider();

let gearBtn = document.getElementById("settings-toggle");
let sidePanel = document.getElementById("settings-sidebar");
let closePanelBtn = document.getElementById("close-settings");
let fontBtns = document.querySelectorAll(".font-option");
let colorBox = document.getElementById("theme-colors-grid");
let clearBtn = document.getElementById("reset-settings");

function showPanel() {
  sidePanel.classList.remove("translate-x-full");
  sidePanel.setAttribute("aria-hidden", "false");
  gearBtn.setAttribute("aria-expanded", "true");
}

function hidePanel() {
  sidePanel.classList.add("translate-x-full");
  sidePanel.setAttribute("aria-hidden", "true");
  gearBtn.setAttribute("aria-expanded", "false");
}

gearBtn.addEventListener("click", showPanel);
closePanelBtn.addEventListener("click", hidePanel);

function pickFont(fontName) {
  document.body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  document.body.classList.add("font-" + fontName);

  for (let i = 0; i < fontBtns.length; i++) {
    let f = fontBtns[i].getAttribute("data-font");
    if (f === fontName) {
      fontBtns[i].classList.add("active");
      fontBtns[i].setAttribute("aria-checked", "true");
    } else {
      fontBtns[i].classList.remove("active");
      fontBtns[i].setAttribute("aria-checked", "false");
    }
  }
  localStorage.setItem("portfolioFont", fontName);
}

for (let i = 0; i < fontBtns.length; i++) {
  let btnRef = fontBtns[i];
  btnRef.addEventListener("click", function () {
    let f = btnRef.getAttribute("data-font");
    pickFont(f);
  });
}

function drawPaletteBtns() {
  let htmlStr = "";
  for (let i = 0; i < paletteList.length; i++) {
    htmlStr += `<button
      class="color-option w-full h-10 rounded-lg border-2 border-white dark:border-slate-700 shadow-md cursor-pointer transition-transform duration-300 hover:scale-110"
      data-color-index="${i}"
      aria-label="${paletteList[i].name}"
      style="background: linear-gradient(135deg, ${paletteList[i].primary}, ${paletteList[i].accent})"
      type="button"
    ></button>`;
  }
  colorBox.innerHTML = htmlStr;

  let swatchBtns = colorBox.querySelectorAll(".color-option");
  for (let i = 0; i < swatchBtns.length; i++) {
    let sBtn = swatchBtns[i];
    sBtn.addEventListener("click", function () {
      let idx = sBtn.getAttribute("data-color-index");
      pickPalette(idx);
    });
  }
}

function pickPalette(idx) {
  let item = paletteList[idx];
  htmlBox.setAttribute(
    "style",
    "--color-primary: " + item.primary + "; --color-secondary: " + item.secondary + "; --color-accent: " + item.accent
  );
  localStorage.setItem("portfolioColor", idx);
}

drawPaletteBtns();

let savedFontVal = localStorage.getItem("portfolioFont");
if (savedFontVal !== null && savedFontVal !== "none") {
  pickFont(savedFontVal);
}

let savedColorVal = localStorage.getItem("portfolioColor");
if (savedColorVal !== null && savedColorVal !== "none") {
  pickPalette(savedColorVal);
}

function restoreDefaults() {
  setPageMode("dark");
  pickFont("tajawal");
  htmlBox.setAttribute("style", "");
  localStorage.setItem("portfolioFont", "none");
  localStorage.setItem("portfolioColor", "none");
  hidePanel();
}

clearBtn.addEventListener("click", restoreDefaults);

let upBtn = document.getElementById("scroll-to-top");

function toggleUpBtn() {
  if (window.scrollY > 400) {
    upBtn.classList.remove("opacity-0", "invisible");
  } else {
    upBtn.classList.add("opacity-0", "invisible");
  }
}

window.addEventListener("scroll", toggleUpBtn);
toggleUpBtn();