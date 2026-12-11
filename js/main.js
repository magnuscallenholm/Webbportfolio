//ABOUT
const aboutButton = document.querySelector(".package-btn-aboutme");
const aboutSection = document.querySelector("#about");
const aboutBackBtn = document.querySelector("#aboutBackBtn");
//SKILLS
const skillsButton = document.querySelector(".package-btn-skills");
const skillsSection = document.querySelector("#skills");
const skillsBackBtn = document.querySelector("#skillsBackBtn");
//EXPERIENCE
const experienceBtn = document.querySelector("#experienceBtn");
const experienceSection = document.querySelector("#experience");
const experienceBackCvBtn = document.querySelector("#experienceBackCvBtn");
const experienceBackPackageBtn = document.querySelector(
  "#experienceBackPackageBtn",
);
//REFERENCES
const referencesBtn = document.querySelector("#referencesBtn");
const referencesSection = document.querySelector("#references");
const referencesBackCvBtn = document.querySelector("#referencesBackCvBtn");
const referencesBackPackageBtn = document.querySelector(
  "#referencesBackPackageBtn",
);

//PROJECTS
const projectButtons = document.querySelectorAll(".project-card[data-project]");
const snakeProjectSection = document.querySelector("#snake-project");
const butterflyProjectSection = document.querySelector("#butterfly-project");

const projectBackProjectsBtns = document.querySelectorAll(
  ".project-back-projects-btn",
);

const projectBackPackageBtns = document.querySelectorAll(
  ".project-back-package-btn",
);

//FOOTER
const homeLinks = document.querySelectorAll('[data-action="go-home"]');

const packageCard = document.querySelector("#packageCard");
const packageSection = document.querySelector("#package");
const backToFrontBtn = document.querySelector("#backToFrontBtn");

//CV AND PROJECT PANEL
const cvPanel = document.querySelector("#cv-panel");
const projectsPanel = document.querySelector("#projects-panel");

//DISPLAY LEFT CONTENT ON DESKTOP
document.body.classList.remove("projects-info-mode");
document.body.classList.remove("cv-info-mode");

//FLIP THE ACTIONFIGURE
const flipButtons = document.querySelectorAll('[data-action="flip-card"]');
const flipDelay = 400;
const flipAnimationTime = 1100;

//PRESS ME BTN FOR SOUND
const pressMeButton = document.querySelector("#pressMeButton");
const pressMeAudio = document.querySelector("#pressMeAudio");

//ABOUT: Shows the About me section.
aboutButton.addEventListener("click", function () {
  openPageMode("about-mode");
});

//ABOUT: Removes about mode so the package section becomes visible again.
aboutBackBtn.addEventListener("click", function () {
  document.body.classList.remove("about-mode");

  requestAnimationFrame(function () {
    packageSection.scrollIntoView({
      behavior: "auto",
      block: "start",
    });
  });
});

//SKILLS: Shows the Skills section.
skillsButton.addEventListener("click", function () {
  openPageMode("skills-mode");
});

//SKILLS: Removes skills mode so the package section becomes visible again.
skillsBackBtn.addEventListener("click", function () {
  document.body.classList.remove("skills-mode");

  requestAnimationFrame(function () {
    packageSection.scrollIntoView({
      behavior: "auto",
      block: "start",
    });
  });
});

//EXPERIENCE: Shows the Experience section.
experienceBtn.addEventListener("click", function () {
  openPageMode("experience-mode");
});

//EXPERIENCE: Removes experience mode so the package section becomes visible again with the flip and CV backside
experienceBackCvBtn.addEventListener("click", function () {
  clearPageModes();

  document.body.classList.add("package-focus-mode");

  packageCard.classList.add("is-flipped");

  projectsPanel.classList.remove("is-active");
  cvPanel.classList.add("is-active");

  requestAnimationFrame(function () {
    packageSection.scrollIntoView({
      behavior: "auto",
      block: "start",
    });
  });
});

//EXPERIENCE: Removes experience mode so the package section becomes visible again.
experienceBackPackageBtn.addEventListener("click", function () {
  document.body.classList.remove("experience-mode");

  packageCard.classList.remove("is-flipped");

  cvPanel.classList.remove("is-active");
  projectsPanel.classList.remove("is-active");

  requestAnimationFrame(function () {
    packageSection.scrollIntoView({
      behavior: "auto",
      block: "start",
    });
  });
});

//REFERENCE: Shows the references section.
referencesBtn.addEventListener("click", function () {
  openPageMode("references-mode");
});

//REFERENCE: Removes references mode so the package section becomes visible again with the flip and CV backside.
referencesBackCvBtn.addEventListener("click", function () {
  clearPageModes();

  document.body.classList.add("package-focus-mode");

  packageCard.classList.add("is-flipped");

  projectsPanel.classList.remove("is-active");
  cvPanel.classList.add("is-active");

  requestAnimationFrame(function () {
    packageSection.scrollIntoView({
      behavior: "auto",
      block: "start",
    });
  });
});

//REFERENCE: Removes references mode so the package section becomes visible again.
referencesBackPackageBtn.addEventListener("click", function () {
  document.body.classList.remove("references-mode");

  packageCard.classList.remove("is-flipped");

  setTimeout(function () {
    hideBackPanels();
  }, flipAnimationTime);

  requestAnimationFrame(function () {
    packageSection.scrollIntoView({
      behavior: "auto",
      block: "start",
    });
  });
});

//PROJECTS: Shows the project section.
projectButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const projectName = button.dataset.project;

    if (projectName === "snake") {
      openPageMode("snake-project-mode");
    }

    if (projectName === "butterfly") {
      openPageMode("butterfly-project-mode");
    }
  });
});

//PROJECTS SNAKE/BUTTERFLY: Returns from project detail view to the projects menu on the backside.
projectBackProjectsBtns.forEach(function (button) {
  button.addEventListener("click", function () {
    clearPageModes();

    document.body.classList.add("package-focus-mode");

    packageCard.classList.add("is-flipped");

    cvPanel.classList.remove("is-active");
    projectsPanel.classList.add("is-active");

    requestAnimationFrame(function () {
      packageSection.scrollIntoView({
        behavior: "auto",
        block: "start",
      });
    });
  });
});

// PROJECTS SNAKE/BUTTERFLY: Returns from project detail view to the package front side.
projectBackPackageBtns.forEach(function (button) {
  button.addEventListener("click", function () {
    clearPageModes();

    packageCard.classList.remove("is-flipped");

    setTimeout(function () {
      hideBackPanels();
    }, flipAnimationTime);

    requestAnimationFrame(function () {
      packageSection.scrollIntoView({
        behavior: "auto",
        block: "start",
      });
    });
  });
});

function hideBackPanels() {
  cvPanel.classList.remove("is-active");
  projectsPanel.classList.remove("is-active");
}

function clearPageModes() {
  document.body.classList.remove("about-mode");
  document.body.classList.remove("skills-mode");
  document.body.classList.remove("contact-mode");
  document.body.classList.remove("experience-mode");
  document.body.classList.remove("references-mode");
  document.body.classList.remove("snake-project-mode");
  document.body.classList.remove("butterfly-project-mode");
  document.body.classList.remove("package-focus-mode");
  document.body.classList.remove("cv-info-mode");
  document.body.classList.remove("projects-info-mode");
}

//BUTTON HINT FUNCTION FOR MOBILE VIEW
let hasShownPackageHint = false;

const packageObserver = new IntersectionObserver(
  function (entries) {
    const packageEntry = entries[0];

    if (packageEntry.isIntersecting && !hasShownPackageHint) {
      hasShownPackageHint = true;

      aboutButton.classList.add("button-hint");

      setTimeout(function () {
        aboutButton.classList.remove("button-hint");
      }, 4000);
    }
  },
  {
    threshold: 0.6,
  },
);

if (window.innerWidth < 900) {
  packageObserver.observe(packageSection);
}

//Open correct page/section
function openPageMode(modeClass) {
  clearPageModes();
  document.body.classList.add(modeClass);

  requestAnimationFrame(function () {
    window.scrollTo({
      top: 0,
      behavior: "auto",
    });
  });
}

//mange (M) HOME BUTTON
homeLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();

    clearPageModes();

    packageCard.classList.remove("is-flipped");
    hideBackPanels();

    requestAnimationFrame(function () {
      window.scrollTo({
        top: 0,
        behavior: "auto",
      });
    });
  });
});

//FLIP BEHAVIOUR TIME and WHERE CV/PROJECTS AND DISPLAY DESKTOP CONTENT
flipButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const sectionName = button.dataset.section;
    const shouldDelayFlip = button.dataset.flipDelay === "true";

    clearPageModes();
    hideBackPanels();

    packageCard.classList.remove("is-flipped");

    if (sectionName === "cv") {
      cvPanel.classList.add("is-active");
      document.body.classList.add("cv-info-mode");
    }

    if (sectionName === "projects") {
      projectsPanel.classList.add("is-active");
      document.body.classList.add("projects-info-mode");
    }

    packageSection.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    if (shouldDelayFlip) {
      // CTA-knappar: låt smooth scroll hända först.
      setTimeout(function () {
        document.body.classList.add("package-focus-mode");
        packageCard.classList.add("is-flipped");
      }, flipDelay);
    } else {
      // Paketets egna knappar: flippa direkt.
      document.body.classList.add("package-focus-mode");
      packageCard.classList.add("is-flipped");
    }
  });
});

//FLIP BACK BUTTON
backToFrontBtn.addEventListener("click", function () {
  packageCard.classList.remove("is-flipped");
  clearPageModes();
  // Wait until the flip animation is finished before hiding the back content.
  setTimeout(function () {
    hideBackPanels();
  }, flipAnimationTime);
});

//PRESS ME BUTTON - PLAY SOUND
if (pressMeButton && pressMeAudio) {
  pressMeButton.addEventListener("click", function () {
    pressMeAudio.currentTime = 0;
    pressMeAudio.play();
  });
}

/*========================
  VG-KLISTERMÄRKE + OMDÖMET
========================*/
const vgSticker = document.querySelector(".vg-sticker");
const vgStickerBtn = document.querySelector("#vgStickerBtn");
const vgNote = document.querySelector("#vgNote");
const vgQuoteSource = document.querySelector("#vgQuoteSource");
const vgQuoteLetters = document.querySelector("#vgQuoteLetters");
const vgReadAllBtn = document.querySelector("#vgReadAllBtn");

// Samma villkor som media queryn för det handskrivna läget i CSS:en.
// Ändrar du den ena måste du ändra den andra.
const handwrittenMode = window.matchMedia(
  "(min-width: 1600px) and (min-height: 850px)",
);

function setStickerOpen(isOpen) {
  vgSticker.classList.toggle("is-open", isOpen);
  vgStickerBtn.setAttribute("aria-expanded", String(isOpen));
}

// Delar upp citatet i en <span> per tecken. --i bestämmer när tecknet skrivs ut.
function buildQuoteLetters() {
  vgQuoteLetters.textContent = "";

  [...vgQuoteSource.textContent.trim()].forEach(function (character, index) {
    const letter = document.createElement("span");
    letter.className = "vg-letter";
    letter.textContent = character;
    letter.style.setProperty("--i", index);
    vgQuoteLetters.appendChild(letter);
  });
}

buildQuoteLetters();

// language.js säger till när språket byts (även när sidan laddas), då byggs citatet om
document.addEventListener("portfolio:languagechange", buildQuoteLetters);

// Hovra med mus i det handskrivna läget: öppna. Texten stannar kvar.
vgStickerBtn.addEventListener("pointerenter", function (event) {
  if (event.pointerType === "mouse" && handwrittenMode.matches) {
    setStickerOpen(true);
  }
});

// Klick, tryck eller Enter: handskrivet läge = öppna, popup-läge = växla
vgStickerBtn.addEventListener("click", function () {
  if (handwrittenMode.matches) {
    setStickerOpen(true);
  } else {
    setStickerOpen(!vgSticker.classList.contains("is-open"));
  }
});

// Popup-läget: klick utanför stänger
document.addEventListener("click", function (event) {
  if (handwrittenMode.matches) {
    return;
  }

  if (!vgSticker.contains(event.target) && !vgNote.contains(event.target)) {
    setStickerOpen(false);
  }
});

// Popup-läget: Escape stänger
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !handwrittenMode.matches) {
    setStickerOpen(false);
  }
});

// Vänd tillbaka: nollställ när vändningen är klar, så skrivs citatet ut igen nästa gång
backToFrontBtn.addEventListener("click", function () {
  setTimeout(function () {
    setStickerOpen(false);
  }, flipAnimationTime);
});

// "Läs alla referenser →" (popup-läget) öppnar samma vy som knappen Referenser
vgReadAllBtn.addEventListener("click", function () {
  setStickerOpen(false);
  openPageMode("references-mode");
});
