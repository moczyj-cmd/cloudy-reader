/**
 * ==========================================================================
 * Cloudy Reader ☁️ Synchronized Engine & State Persistence Layer (v1.8.0 Master)
 * ==========================================================================
 */

const DEFAULT_STATIC_SETS = {
  static1: {
    name: "Streamline",
    font: 3,
    size: 14,
    theme: 6, // 6 = Blue
    kinetic: false,
    contrast: true,
    tint: "off",
    tintIntensity: 0,
  },
  static2: {
    name: "E-Reader",
    font: 17,
    size: 17,
    theme: 6, // 6 = Blue
    kinetic: false,
    contrast: true,
    tint: "off",
    tintIntensity: 0,
  },
};

const DEFAULT_AUTOMATCH_SETS = {
  autoMatch1: {
    theme: 5, // 5 = Orange (Unicorn Theme)
    light: {
      name: "Paper",
      font: 4,
      size: 12,
      kinetic: false,
      contrast: true,
      tint: "amber",
      tintIntensity: 17,
    },
    dark: {
      name: "Dark BG",
      font: 15,
      size: 12,
      kinetic: true,
      contrast: true,
      tint: "blackout",
      tintIntensity: 24,
    },
  },
  autoMatch2: {
    theme: 5, // 5 = Orange (Unicorn Theme)
    light: {
      name: "Scholar Day",
      font: 20,
      size: 17,
      kinetic: false,
      contrast: true,
      tint: "amber",
      tintIntensity: 12,
    },
    dark: {
      name: "Night Study",
      font: 3,
      size: 14,
      kinetic: false,
      contrast: true,
      tint: "blackout",
      tintIntensity: 18,
    },
  },
};

const DEFAULT_JOURNAL_TABS = [
  { id: 1, title: "Daily Agenda", content: "" },
  { id: 2, title: "Study Notes", content: "" },
];

const THEME_ID_MAP = [
  "",
  "studio-pro",
  "green",
  "purple",
  "dark",
  "orange",
  "blue",
];
const TINT_MODES = ["off", "red", "amber", "blackout"];
const TINT_LABELS = {
  off: "Off",
  red: "Red",
  amber: "Amber",
  blackout: "Blackout",
};
const MAX_NOTES_CHARS = 2000;
const MAX_JOURNAL_TABS = 15;

const CloudyEngine = {
  activeTabIsDark: false,
  kitchenPulseTick: null,
  hudClockInterval: null,
  tourCurrentStep: 0,

  tourSteps: [
    {
      badge: "STEP 1 OF 4",
      title: "Welcome to Absolute Digital Ergonomics",
      body: "Cloudy Reader is a 100% local, zero-telemetry workspace engineered to eliminate optical crowding, eye strain, and harsh screen glare.",
      tag: "WORKSPACE ARCHITECTURE",
      hint: "Left Column: 6 collapsible feature suites • Right Column: Instant sensory toggles, Screen Tinting & Live HUD Inspector.",
    },
    {
      badge: "STEP 2 OF 4",
      title: "Master Typography & Curated Suits",
      body: "Many sites still default to legacy typefaces built for 1990s low-DPI CRTs. Cloudy Reader replaces them with 20 local .woff2 open-source fonts (Power, Wellness, Tech, Scholar) plus Custom Static Sets and Auto-Match pairs—100% local, zero outbound telemetry.",
      tag: "TYPOGRAPHY SUITE",
      hint: "Hover over any font button for legibility notes; optical smoothing and local .woff2 files keep rendering sharp on high-DPI displays.",
    },
    {
      badge: "STEP 3 OF 4",
      title: "Focus Tones & Atmosphere Lighting",
      body: "Activate localized Solfeggio acoustic frequencies (532Hz, 582Hz, Dual Chord, Brown Noise, Shimmer) and full-spectrum environmental lighting hubs.",
      tag: "SENSORY SUITE",
      hint: "Use the Atmosphere Lamp accordion or Light Kitchen to dial in restorative 525nm green wavelengths, deep blues, and breathing color rhythms.",
    },
    {
      badge: "STEP 4 OF 4",
      title: "Agenda Notebook & Privacy Shield",
      body: "Maintain up to 15 local planning tabs (2,000 chars each) with instant Markdown (.md) export and live HUD pinning. 100% air-gapped protection.",
      tag: "SOVEREIGN PRIVACY",
      hint: "All settings are stored strictly on-device via chrome.storage.local with zero external server pings. You are fully locked in. Enjoy the read!",
    },
  ],

  state: {
    rosterVersion: 16,
    selectedTint: "off",
    shieldIntensity: 0,
    curatedThemeIndex: 0,
    fontSizeIndex: 0,
    sizeMatrix: [14, 17, 22],
    enabledTiles: [],
    uiTheme: "blue",
    previousUiTheme: "blue",
    adaptiveContrast: false,
    kineticFocus: false,

    userNotes: "",
    notesInHud: false,
    journalTabs: JSON.parse(JSON.stringify(DEFAULT_JOURNAL_TABS)),
    activeJournalTabId: 1,

    static1: JSON.parse(JSON.stringify(DEFAULT_STATIC_SETS.static1)),
    static2: JSON.parse(JSON.stringify(DEFAULT_STATIC_SETS.static2)),
    autoMatch1: JSON.parse(JSON.stringify(DEFAULT_AUTOMATCH_SETS.autoMatch1)),
    autoMatch2: JSON.parse(JSON.stringify(DEFAULT_AUTOMATCH_SETS.autoMatch2)),

    activeStaticSet: 1,
    activeVaultAutoMatch: 1,
    activeVaultAmSide: "light",
    activeDeckAutoMatch: 1,

    kitchenActiveSlots: [0, 1, 2, 3],
    kitchenWl: 480,
    kitchenTemp: 4600,
    kitchenRhythm: 12,
  },

  ambient: {
    view: "hub",
    greenMode: "cycle",
    greenStep: 1,
    blueMode: "rezzed",
    amberMode: "breathe",
  },

  uiThemesList: [
    { id: "blue", label: "BLUE" },
    { id: "studio-pro", label: "STUDIO PRO" },
    { id: "green", label: "GREEN" },
    { id: "purple", label: "PURPLE" },
    { id: "dark", label: "DARK" },
    { id: "orange", label: "ORANGE" },
  ],

  customFonts: [
    "Native UI",
    "Source Sans 3",
    "Noto Sans",
    "Atkinson Next",
    "Ubuntu Sans",
    "IBM Plex Sans",
    "Plus Jakarta Sans",
    "Andika",
    "Lexend",
    "OpenDyslexic",
    "Verdana",
    "Cascadia Mono",
    "Ubuntu Sans Mono",
    "Fira Code",
    "Source Code Pro",
    "IBM Plex Mono",
    "Source Serif 4",
    "Literata",
    "EB Garamond",
    "Palatino",
    "Lora",
  ],

  fontZones: [
    "System Default",
    "Power Suite",
    "Power Suite",
    "Power Suite",
    "Power Suite",
    "Power Suite",
    "Wellness Suite",
    "Wellness Suite",
    "Wellness Suite",
    "Wellness Suite",
    "Wellness Suite",
    "Tech Suite",
    "Tech Suite",
    "Tech Suite",
    "Tech Suite",
    "Tech Suite",
    "Scholar Suite",
    "Scholar Suite",
    "Scholar Suite",
    "Scholar Suite",
    "Scholar Suite",
  ],

  themeOrigins: [
    "Standard browser rendering with zero typographic overrides.",
    "Adobe's crown jewel and very first open-source typeface. Master typographer Paul D. Hunt stripped away a century of print clutter to forge pure digital crystal—so trusted for high-stakes clarity that the U.S. Government adopted it for official national portals.",
    "When computers hit an unrecognized character, they render dead white boxes engineers call 'tofu' (□). Google invested millions of dollars across a monumental 10-year global engineering mission—mapping over 800 languages and 100 scripts—to achieve 'No More Tofu' (No-to). You are looking at a multi-million-dollar marvel of human preservation.",
    "Engineered by the Braille Institute and named after founder J. Robert Atkinson, who lost his sight and reinvented Braille. Every hook, spur, and open loop is custom-sculpted so your brain never confuses a capital 'I', lowercase 'l', or '1'—turning effortless recognition into a daily superpower.",
    "Re-engineered for modern high-density displays by London's legendary Dalton Maag foundry. Notice the warm, curved human geometry and tailored horizontal tightness—it stops 'flashcard jumping' between words and makes standard system fonts feel cold and dated.",
    "After paying millions of dollars in corporate font licensing fees for over 50 years, IBM commissioned their own signature masterpiece from scratch and gifted it to the world. Built around 'Man vs. Machine,' look closely: warm, human curves on the outside, paired with razor-sharp machine cuts on the inside.",
    "Commissioned in 2020 by the Government of Jakarta and designed by Gumpita Rahayu at Tokotype foundry for the city's '+Jakarta' civic identity. Inspired by classic 1920s German geometric grotesques, its precision ink-traps and open apertures were engineered to unify a modern metropolis of 10 million people.",
    "Crafted by SIL International—the actual architects of the global Open Font License—specifically for foundational literacy. Every letter is stripped of visual ambiguity and spaced to breathe, letting tired eyes glide across the page with zero friction.",
    "Born from clinical research by educational therapist Dr. Bonnie Shaver-Troup and commissioned by Google. Built on a breakthrough discovery: most reading fatigue is actually caused by optical crowding. Lexend opens the visual channel to reduce visual crowding and reading fatigue.",
    "Created by Abelardo Gonzalez using 'visual gravity.' Each letter is forged with a heavy, weighted baseline and unique asymmetry—acting like a physical anchor that stops characters from flipping, rotating, or swimming on the page.",
    "Hand-crafted pixel-by-pixel by legendary master Matthew Carter before smoothing a single curve. With massive lowercase height and generous spacing, it remains the official accessibility standard for Texas Health & Human Services.",
    "Microsoft's flagship terminal gem, forged specifically as the default voice of Visual Studio Code. Built for operators who stare at complex logic for 12 hours a day, keeping every bracket, number, and word unmistakably crisp.",
    "The crown jewel of the Linux terminal—and a secret weapon for reading small text. Every letter sits in its own generous, fixed-width chamber while keeping Ubuntu's warm human curves, letting your eyes lock onto whole words without jumping or straining.",
    "Born from Mozilla's collaboration with German design legend Erik Spiekermann and tuned by Nikita Prokopov. Originally engineered to make tiny mobile screens readable at a glance, it turns dense technical pages into a clean, high-velocity rhythm.",
    "Adobe's precision-engineered sibling to Source Sans. Every character shares the exact same horizontal footprint, turning chaotic log files, data tables, and technical documentation into laser-aligned columns.",
    "After paying millions in corporate font licensing fees for decades, IBM forged their own open-source family. Pairing classic computing heritage with razor-sharp modern cuts, this fixed-width gem makes any webpage read like a classified intelligence brief.",
    "Adobe's modern literary triumph by Frank Grießhammer. Unlike antique print fonts that turn spindly and weak on computer monitors, its sturdy, balanced strokes command the screen like fine ink on heavy cotton paper.",
    "Google Play Books' custom-commissioned flagship e-reader typeface. Legacy newspaper fonts were built in the 1930s to cram tiny ink onto cheap paper—Literata was engineered from scratch to eliminate pixel-shimmer on glowing glass screens.",
    "In 1500s Paris, master artisan Claude Garamont hand-carved these letterforms onto steel rods and struck them into pure copper molds to birth Renaissance publishing. Digitized directly from an original 1592 museum specimen, turning this on transforms your screen into a 400-year-old literary treasure.",
    "Crafted by master calligrapher Hermann Zapf and named after a 16th-century Italian penman. Revered as the gold standard for medical and academic journals, its wide, graceful openings refuse to blur even during marathon study sessions.",
    "Designed by typographer Olga Karpushina and debuted with Cyreal foundry in 2011. Drawing from traditional brushed calligraphy, its contrasting strokes and warm, sturdy serifs were specifically engineered to bring classic literary rhythm to modern glowing screens.",
  ],

  customThemes: [
    "Theme: Universal",
    "Theme: Studio Pro",
    "Theme: Green",
    "Theme: Purple",
    "Theme: Dark",
    "Theme: Orange",
    "Theme: Blue",
  ],

  nodes: {},
  originalDisclaimerText:
    "<strong>Cloudy Reader ☁️ Ergonomic Baseline</strong><br> This is a client-side environmental customization utility designed to optimize visual comfort and reduce screen friction. It is not a medical device or ADA compliance overlay, and is not intended to diagnose, treat, cure, or prevent any clinical condition. <strong>By using this extension, you acknowledge and agree to these terms.</strong>",

  init() {
    this.cacheDOM();
    this.closeAllAccordions();
    this.startLiveHudClock();
    this.bindEvents();
    this.hydrateSilo();
    this.updateDeckCustomButtons();
    this.updateAmbientUI();
    this.initQuickTour();
    this.initCalculator();
  },

  cacheDOM() {
    this.nodes.kineticFocusRow = document.getElementById("kineticFocusRow");
    this.nodes.adaptiveContrastRow = document.getElementById(
      "adaptiveContrastRow",
    );
    this.nodes.fontSizeControlRow =
      document.getElementById("fontSizeControlRow");
    this.nodes.kineticFocusBtn = document.getElementById("kineticFocusBtn");
    this.nodes.adaptiveContrastBtn = document.getElementById(
      "adaptiveContrastBtn",
    );
    this.nodes.fontModeCycleBtn = document.getElementById("fontModeCycleBtn");
    this.nodes.createCustomSetBtn =
      document.getElementById("createCustomSetBtn");

    this.nodes.accordionSections =
      document.querySelectorAll(".accordion-section");
    this.nodes.accordionHeaders = document.querySelectorAll(
      ".accordion-header[data-acc-target]",
    );
    this.nodes.lampQuickBtns = document.querySelectorAll(
      ".lamp-quick-btn[data-lamp-Quick]",
    );

    this.nodes.journalTabsList = document.getElementById("journalTabsList");
    this.nodes.journalAddTabBtn = document.getElementById("journalAddTabBtn");
    this.nodes.journalExpandBtn = document.getElementById("journalExpandBtn");
    this.nodes.journalTabTitleInput = document.getElementById(
      "journalTabTitleInput",
    );
    this.nodes.journalExportMdBtn =
      document.getElementById("journalExportMdBtn");
    this.nodes.journalDeleteTabBtn = document.getElementById(
      "journalDeleteTabBtn",
    );
    this.nodes.cloudyNotesArea = document.getElementById("cloudyNotesArea");
    this.nodes.notesCharCount = document.getElementById("notesCharCount");
    this.nodes.notesHudToggleBtn = document.getElementById("notesHudToggleBtn");
    this.nodes.hudClockReadout = document.getElementById("hudClockReadout");

    this.nodes.themePrev = document.getElementById("themePrev");
    this.nodes.themeNext = document.getElementById("themeNext");
    this.nodes.activeThemeDisplay =
      document.getElementById("activeThemeDisplay");

    this.nodes.customSetPrev = document.getElementById("customSetPrev");
    this.nodes.customSetNext = document.getElementById("customSetNext");
    this.nodes.customSetLabel = document.getElementById("customSetLabel");
    this.nodes.customSetBtn = document.getElementById("customSetBtn");
    this.nodes.cName = document.getElementById("c-name");
    this.nodes.cFont = document.getElementById("c-font");
    this.nodes.cSize = document.getElementById("c-size");
    this.nodes.cTheme = document.getElementById("c-theme");
    this.nodes.cKinetic = document.getElementById("c-kinetic");
    this.nodes.cContrast = document.getElementById("c-contrast");
    this.nodes.cTint = document.getElementById("c-tint");
    this.nodes.cTintSlider = document.getElementById("c-tint-slider");
    this.nodes.cTintVal = document.getElementById("c-tint-val");

    this.nodes.amVaultLabel = document.getElementById("amVaultLabel");
    this.nodes.amVaultPrev = document.getElementById("amVaultPrev");
    this.nodes.amVaultNext = document.getElementById("amVaultNext");
    this.nodes.amSideToggleBtn = document.getElementById("amSideToggleBtn");
    this.nodes.amName = document.getElementById("am-name");
    this.nodes.amResetBtn = document.getElementById("amResetBtn");
    this.nodes.amFont = document.getElementById("am-font");
    this.nodes.amSize = document.getElementById("am-size");
    this.nodes.amTheme = document.getElementById("am-theme");
    this.nodes.amKinetic = document.getElementById("am-kinetic");
    this.nodes.amContrast = document.getElementById("am-contrast");
    this.nodes.amTint = document.getElementById("am-tint");
    this.nodes.amTintGauge = document.getElementById("am-tint-gauge");
    this.nodes.amTintSlider = document.getElementById("am-tint-slider");
    this.nodes.amTintVal = document.getElementById("am-tint-val");

    this.nodes.deckStaticName1 = document.getElementById("deckStaticName1");
    this.nodes.deckStaticName2 = document.getElementById("deckStaticName2");
    this.nodes.deckAmSetLabel = document.getElementById("deckAmSetLabel");
    this.nodes.deckAmPrev = document.getElementById("deckAmPrev");
    this.nodes.deckAmNext = document.getElementById("deckAmNext");
    this.nodes.autoMatchDeckBtn = document.getElementById("autoMatchDeckBtn");
    this.nodes.amDeckLightName = document.getElementById("amDeckLightName");
    this.nodes.amDeckDarkName = document.getElementById("amDeckDarkName");
    this.nodes.amDeckLightCard = document.getElementById("amDeckLightCard");
    this.nodes.amDeckDarkCard = document.getElementById("amDeckDarkCard");

    this.nodes.html = document.documentElement;
    this.nodes.shieldSlider = document.getElementById("shield-slider");
    this.nodes.intensityDisplay = document.getElementById("intensityValue");
    this.nodes.tintCyclePill = document.getElementById("tintCyclePill");
    this.nodes.tintCyclePrev = document.getElementById("tintCyclePrev");
    this.nodes.tintCycleLabel = document.getElementById("tintCycleLabel");
    this.nodes.tintCycleNext = document.getElementById("tintCycleNext");

    this.nodes.folderTabs = document.querySelectorAll(".folder-tab");
    this.nodes.fontRosters = document.querySelectorAll(".font-roster");
    this.nodes.fontBtns = document.querySelectorAll(".font-btn");
    this.nodes.sensoryRows = document.querySelectorAll(
      ".sensory-row[data-tile-id]",
    );
    this.nodes.hzReadout = document.getElementById("hzReadout");

    this.nodes.ambientToggle = document.getElementById("ambientToggle");
    this.nodes.ambientOverlay = document.getElementById("ambientOverlay");
    this.nodes.btnAmbientBack = document.getElementById("btnAmbientBack");
    this.nodes.greenZone = document.getElementById("greenZone");
    this.nodes.blueZone = document.getElementById("blueZone");
    this.nodes.amberZone = document.getElementById("amberZone");
    this.nodes.kitchenZone = document.getElementById("kitchenZone");
    this.nodes.kitchenBg = document.getElementById("kitchenBg");
    this.nodes.lampClickLayers = document.querySelectorAll(".lamp-click-layer");
    this.nodes.ambientExpandBtn = document.getElementById("ambientExpandBtn");
    this.nodes.ambientFullScreenBtn = document.getElementById(
      "ambientFullScreenBtn",
    );

    this.nodes.btnGreenCycle = document.getElementById("btnGreenCycle");
    this.nodes.btnGreenStatic = document.getElementById("btnGreenStatic");
    this.nodes.lblGreenCycle = document.getElementById("lblGreenCycle");
    this.nodes.lblGreenStatic = document.getElementById("lblGreenStatic");

    this.nodes.btnBlueCoffee = document.getElementById("btnBlueCoffee");
    this.nodes.btnBlueRezzed = document.getElementById("btnBlueRezzed");
    this.nodes.btnBlueCycle = document.getElementById("btnBlueCycle");

    this.nodes.btnAmberBreathe = document.getElementById("btnAmberBreathe");
    this.nodes.btnAmberStatic = document.getElementById("btnAmberStatic");
    this.nodes.btnAmberBlend = document.getElementById("btnAmberBlend");

    this.nodes.kitchenSlots = document.querySelectorAll(".kitchen-slot-btn");
    this.nodes.ksWavelength = document.getElementById("ksWavelength");
    this.nodes.ksColorTemp = document.getElementById("ksColorTemp");
    this.nodes.ksRhythm = document.getElementById("ksRhythm");
    this.nodes.ksWlBadge = document.getElementById("ksWlBadge");
    this.nodes.ksTempBadge = document.getElementById("ksTempBadge");
    this.nodes.ksRhythmBadge = document.getElementById("ksRhythmBadge");
    this.nodes.kReadoutWl = document.getElementById("kReadoutWl");
    this.nodes.kReadoutTemp = document.getElementById("kReadoutTemp");
    this.nodes.kReadoutPhase = document.getElementById("kReadoutPhase");
    this.nodes.kReadoutIntensity = document.getElementById("kReadoutIntensity");

    this.nodes.resetFontSizesBtn = document.getElementById("resetFontSizesBtn");
    this.nodes.fontDropdowns = document.querySelectorAll(".font-dropdown");
    this.nodes.masterPowerBtn = document.getElementById("masterPowerBtn");
    this.nodes.quickTourBtn = document.getElementById("quickTourBtn");
    this.nodes.onboardingOverlay = document.getElementById("onboardingOverlay");
    this.nodes.tourStepBadge = document.getElementById("tourStepBadge");
    this.nodes.tourTitle = document.getElementById("tourTitle");
    this.nodes.tourBody = document.getElementById("tourBody");
    this.nodes.tourHintTag = document.getElementById("tourHintTag");
    this.nodes.tourHintText = document.getElementById("tourHintText");
    this.nodes.tourPrevBtn = document.getElementById("tourPrevBtn");
    this.nodes.tourNextBtn = document.getElementById("tourNextBtn");
    this.nodes.tourSkipBtn = document.getElementById("tourSkipBtn");
  },

  // Out-of-the-Box Quick Tour Controller
  initQuickTour() {
    if (!this.nodes.onboardingOverlay) return;

    const renderStep = (idx) => {
      this.tourCurrentStep = idx;
      const stepData = this.tourSteps[idx];
      if (!stepData) return;

      if (this.nodes.tourStepBadge)
        this.nodes.tourStepBadge.textContent = stepData.badge;
      if (this.nodes.tourTitle)
        this.nodes.tourTitle.textContent = stepData.title;
      if (this.nodes.tourBody) this.nodes.tourBody.textContent = stepData.body;
      if (this.nodes.tourHintTag)
        this.nodes.tourHintTag.textContent = stepData.tag;
      if (this.nodes.tourHintText)
        this.nodes.tourHintText.textContent = stepData.hint;

      if (this.nodes.tourPrevBtn) {
        this.nodes.tourPrevBtn.disabled = idx === 0;
      }
      if (this.nodes.tourNextBtn) {
        this.nodes.tourNextBtn.textContent =
          idx === this.tourSteps.length - 1 ? "Finish ✓" : "Next →";
      }

      const dots = this.nodes.onboardingOverlay.querySelectorAll(".tour-dot");
      dots.forEach((dot, dIdx) => {
        dot.classList.toggle("active", dIdx === idx);
      });
    };

    const openTour = () => {
      renderStep(0);
      this.nodes.onboardingOverlay.classList.add("active");
    };

    const closeTour = () => {
      this.nodes.onboardingOverlay.classList.remove("active");
      if (typeof chrome !== "undefined" && chrome.storage) {
        chrome.storage.local.set({ CloudyReader_TourCompleted: true });
      }
    };

    if (this.nodes.quickTourBtn) {
      this.nodes.quickTourBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openTour();
      });
    }

    if (this.nodes.tourNextBtn) {
      this.nodes.tourNextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.tourCurrentStep < this.tourSteps.length - 1) {
          renderStep(this.tourCurrentStep + 1);
        } else {
          closeTour();
        }
      });
    }

    if (this.nodes.tourPrevBtn) {
      this.nodes.tourPrevBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (this.tourCurrentStep > 0) {
          renderStep(this.tourCurrentStep - 1);
        }
      });
    }

    if (this.nodes.tourSkipBtn) {
      this.nodes.tourSkipBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        closeTour();
      });
    }

    const dotEls = this.nodes.onboardingOverlay.querySelectorAll(".tour-dot");
    dotEls.forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        const targetStep = parseInt(dot.getAttribute("data-step"), 10);
        if (!isNaN(targetStep)) renderStep(targetStep);
      });
    });

    // Check if first install / first run
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.local.get(["CloudyReader_TourCompleted"], (res) => {
        if (!res.CloudyReader_TourCompleted) {
          setTimeout(openTour, 400);
        }
      });
    }
  },

  // Safe, eval()-Free Calculator with Keyboard Support (Active Only While Open)
  initCalculator() {
    const accEl = document.getElementById("accCalculator");
    const displayEl = document.getElementById("calcDisplay");
    const exprEl = document.getElementById("calcExpr");
    const valEl = document.getElementById("calcVal");
    const gridEl = document.getElementById("calcGrid");
    if (!accEl || !exprEl || !valEl || !gridEl) return;

    const OP_SYMBOLS = { "+": "+", "-": "−", "*": "×", "/": "÷" };
    const calc = {
      current: "0",
      previous: null,
      operator: null,
      overwrite: false,
      exprText: "",
    };

    const formatNum = (n) => {
      if (!isFinite(n) || isNaN(n)) return "Error";
      const rounded = Number(n.toPrecision(12));
      if (
        Math.abs(rounded) >= 1e12 ||
        (Math.abs(rounded) > 0 && Math.abs(rounded) < 1e-7)
      ) {
        return rounded.toExponential(5).replace(/\.?0+e/, "e");
      }
      return String(rounded);
    };

    const compute = (a, b, op) => {
      if (op === "+") return a + b;
      if (op === "-") return a - b;
      if (op === "*") return a * b;
      if (op === "/") return b === 0 ? NaN : a / b;
      return b;
    };

    const render = () => {
      valEl.textContent = calc.current;
      exprEl.textContent = calc.exprText;
    };

    const handleAction = (action, val) => {
      if (action === "clear") {
        calc.current = "0";
        calc.previous = null;
        calc.operator = null;
        calc.overwrite = false;
        calc.exprText = "";
      } else if (action === "digit") {
        if (calc.overwrite || calc.current === "Error") {
          calc.current = val;
          calc.overwrite = false;
          if (calc.operator === null) calc.exprText = "";
        } else if (calc.current === "0") {
          calc.current = val;
        } else if (calc.current.replace("-", "").length < 14) {
          calc.current += val;
        }
      } else if (action === "decimal") {
        if (calc.overwrite || calc.current === "Error") {
          calc.current = "0.";
          calc.overwrite = false;
          if (calc.operator === null) calc.exprText = "";
        } else if (!calc.current.includes(".")) {
          calc.current += ".";
        }
      } else if (action === "backspace") {
        if (calc.overwrite || calc.current === "Error") {
          calc.current = "0";
          calc.overwrite = false;
        } else {
          calc.current = calc.current.slice(0, -1);
          if (!calc.current || calc.current === "-") calc.current = "0";
        }
      } else if (action === "sign") {
        if (calc.current !== "0" && calc.current !== "Error") {
          calc.current = calc.current.startsWith("-")
            ? calc.current.slice(1)
            : "-" + calc.current;
        }
      } else if (action === "percent") {
        if (calc.current !== "Error") {
          calc.current = formatNum(parseFloat(calc.current) / 100);
        }
      } else if (action === "op") {
        if (calc.current === "Error") return;
        const curNum = parseFloat(calc.current);
        if (
          calc.operator !== null &&
          calc.previous !== null &&
          !calc.overwrite
        ) {
          const res = compute(calc.previous, curNum, calc.operator);
          const formatted = formatNum(res);
          calc.current = formatted;
          if (formatted === "Error") {
            calc.previous = null;
            calc.operator = null;
            calc.exprText = "";
            calc.overwrite = true;
            render();
            return;
          }
          calc.previous = parseFloat(formatted);
        } else {
          calc.previous = curNum;
        }
        calc.operator = val;
        calc.overwrite = true;
        calc.exprText = formatNum(calc.previous) + " " + OP_SYMBOLS[val];
      } else if (action === "equals") {
        if (
          calc.operator === null ||
          calc.previous === null ||
          calc.current === "Error"
        ) {
          return;
        }
        const curNum = parseFloat(calc.current);
        const res = compute(calc.previous, curNum, calc.operator);
        calc.exprText =
          formatNum(calc.previous) +
          " " +
          OP_SYMBOLS[calc.operator] +
          " " +
          formatNum(curNum) +
          " =";
        calc.current = formatNum(res);
        calc.previous = null;
        calc.operator = null;
        calc.overwrite = true;
      }
      render();
    };

    const flashKey = (keyStr) => {
      const btn = gridEl.querySelector(
        '.calc-btn[data-calc-key="' + keyStr + '"]',
      );
      if (!btn) return;
      btn.classList.add("key-flash");
      setTimeout(() => btn.classList.remove("key-flash"), 120);
    };

    gridEl.querySelectorAll(".calc-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        btn.blur();
        handleAction(
          btn.getAttribute("data-calc-action"),
          btn.getAttribute("data-calc-val"),
        );
      });
    });

    if (displayEl) {
      displayEl.addEventListener("click", (e) => {
        e.stopPropagation();
        if (e.detail > 0) displayEl.blur();
        if (!calc.current || calc.current === "Error") return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(calc.current).catch(() => {});
        }
        this.flashHUDAlert(
          '<span class="hud-header">COPIED: <span class="hud-font-name">' +
            this.escapeHTML(calc.current) +
            '</span></span><span class="hud-lore">Calculator result copied to clipboard.</span>',
        );
      });
    }

    document.addEventListener("keydown", (e) => {
      if (!accEl.classList.contains("open")) return;
      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (
        document.activeElement === displayEl &&
        (e.key === "Enter" || e.key === " ")
      ) {
        return;
      }

      if (e.key >= "0" && e.key <= "9") {
        e.preventDefault();
        handleAction("digit", e.key);
        flashKey(e.key);
      } else if (e.key === ".") {
        e.preventDefault();
        handleAction("decimal");
        flashKey(".");
      } else if (["+", "-", "*", "/"].includes(e.key)) {
        e.preventDefault();
        handleAction("op", e.key);
        flashKey(e.key);
      } else if (e.key === "%") {
        e.preventDefault();
        handleAction("percent");
        flashKey("%");
      } else if (e.key === "Enter" || e.key === "=") {
        e.preventDefault();
        handleAction("equals");
        flashKey("Enter");
      } else if (e.key === "Backspace") {
        e.preventDefault();
        handleAction("backspace");
        flashKey("Backspace");
      } else if (
        e.key === "c" ||
        e.key === "C" ||
        e.key === "Delete" ||
        e.key === "Escape"
      ) {
        e.preventDefault();
        handleAction("clear");
        flashKey("c");
      }
    });

    render();
  },

  // Calm Live System Clock (Seconds Removed for Zero Distraction)
  startLiveHudClock() {
    const updateClock = () => {
      if (!this.nodes.hudClockReadout) return;
      const now = new Date();
      const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
      const months = [
        "JAN",
        "FEB",
        "MAR",
        "APR",
        "MAY",
        "JUN",
        "JUL",
        "AUG",
        "SEP",
        "OCT",
        "NOV",
        "DEC",
      ];
      let hours = now.getHours();
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12;
      if (hours === 0) hours = 12;
      const minStr = String(now.getMinutes()).padStart(2, "0");

      this.nodes.hudClockReadout.textContent =
        days[now.getDay()] +
        ", " +
        months[now.getMonth()] +
        " " +
        now.getDate() +
        ", " +
        now.getFullYear() +
        "  •  " +
        hours +
        ":" +
        minStr +
        " " +
        ampm;
    };
    updateClock();
    if (this.hudClockInterval) clearInterval(this.hudClockInterval);
    this.hudClockInterval = setInterval(updateClock, 1000);
  },

  collapseExpandedJournal() {
    document.documentElement.classList.remove("expanded-journal");
    document.body.classList.remove("expanded-journal");
    if (this.nodes.journalExpandBtn) {
      this.nodes.journalExpandBtn.classList.remove("active");
    }
    if (!document.documentElement.classList.contains("expanded-lamp")) {
      if (this.nodes.html) this.nodes.html.style.width = "560px";
      document.body.style.width = "560px";
    }
  },

  closeAllAccordions() {
    this.nodes.accordionSections.forEach((sec) => {
      sec.classList.remove("open");
      const arr = sec.querySelector(".acc-arrow");
      if (arr) arr.textContent = "▸";
    });
    this.collapseExpandedJournal();
  },

  toggleAccordion(targetId, forceOpen = false) {
    const targetSection = document.getElementById(targetId);
    if (!targetSection) return;
    const isCurrentlyOpen = targetSection.classList.contains("open");

    this.closeAllAccordions();

    if (forceOpen || !isCurrentlyOpen) {
      targetSection.classList.add("open");
      const arr = targetSection.querySelector(".acc-arrow");
      if (arr) arr.textContent = "▾";
    }
  },

  updateTintCycleUI(tintMode) {
    const cleanMode = TINT_LABELS[tintMode] ? tintMode : "off";
    if (this.nodes.tintCycleLabel) {
      this.nodes.tintCycleLabel.textContent = TINT_LABELS[cleanMode];
    }
    if (this.nodes.tintCyclePill) {
      this.nodes.tintCyclePill.setAttribute("data-tint", cleanMode);
      this.nodes.tintCyclePill.classList.toggle("active", cleanMode !== "off");
    }
  },

  escapeHTML(rawStr) {
    return String(rawStr || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  },

  ensureJournalTabsInitialized() {
    if (
      !Array.isArray(this.state.journalTabs) ||
      this.state.journalTabs.length === 0
    ) {
      const migratedContent = (this.state.userNotes || "").substring(
        0,
        MAX_NOTES_CHARS,
      );
      this.state.journalTabs = [
        { id: 1, title: "Daily Agenda", content: migratedContent },
        { id: 2, title: "Study Notes", content: "" },
      ];
      this.state.activeJournalTabId = 1;
    }
    const found = this.state.journalTabs.find(
      (t) => t.id === this.state.activeJournalTabId,
    );
    if (!found) {
      this.state.activeJournalTabId = this.state.journalTabs[0].id;
    }
  },

  getActiveJournalTab() {
    this.ensureJournalTabsInitialized();
    return (
      this.state.journalTabs.find(
        (t) => t.id === this.state.activeJournalTabId,
      ) || this.state.journalTabs[0]
    );
  },

  renderJournalUI() {
    this.ensureJournalTabsInitialized();
    const activeTab = this.getActiveJournalTab();

    if (this.nodes.journalTabsList) {
      this.nodes.journalTabsList.innerHTML = "";
      this.state.journalTabs.forEach((tab, index) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className =
          "journal-ear-tab" + (tab.id === activeTab.id ? " active" : "");
        btn.textContent =
          tab.title && tab.title.trim()
            ? tab.title.trim()
            : "Tab " + (index + 1);
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          this.state.activeJournalTabId = tab.id;
          this.renderJournalUI();
          if (this.state.notesInHud) {
            this.restoreDefaultHUD();
          }
          if (typeof chrome !== "undefined" && chrome.storage) {
            chrome.storage.local.set({
              CloudyReader_ActiveManifest: this.state,
            });
          }
        });
        this.nodes.journalTabsList.appendChild(btn);
      });
    }

    if (this.nodes.journalAddTabBtn) {
      this.nodes.journalAddTabBtn.disabled =
        this.state.journalTabs.length >= MAX_JOURNAL_TABS;
    }
    if (this.nodes.journalTabTitleInput) {
      this.nodes.journalTabTitleInput.value = activeTab.title || "";
    }
    if (this.nodes.cloudyNotesArea) {
      this.nodes.cloudyNotesArea.value = activeTab.content || "";
    }

    this.updateNotesCounter(activeTab.content || "");
    this.renderNotesHudBtn();
  },

  updateNotesCounter(textVal) {
    const cleanText = (textVal || "").substring(0, MAX_NOTES_CHARS);
    if (this.nodes.notesCharCount) {
      this.nodes.notesCharCount.textContent =
        String(cleanText.length) + " / " + String(MAX_NOTES_CHARS) + " Chars";
    }
  },

  renderNotesHudBtn() {
    if (!this.nodes.notesHudToggleBtn) return;
    const isPinned = !!this.state.notesInHud;
    this.nodes.notesHudToggleBtn.classList.toggle("active", isPinned);
    this.nodes.notesHudToggleBtn.textContent = isPinned
      ? "Remove from HUD?"
      : "Display in HUD?";
  },

  exportActiveTabToMarkdown() {
    const activeTab = this.getActiveJournalTab();
    const rawTitle =
      activeTab.title && activeTab.title.trim()
        ? activeTab.title.trim()
        : "Agenda-Note";
    let safeFileName = rawTitle.toLowerCase().replace(/[^a-z0-9-_]+/g, "-");
    while (safeFileName.startsWith("-")) {
      safeFileName = safeFileName.substring(1);
    }
    while (safeFileName.endsWith("-")) {
      safeFileName = safeFileName.substring(0, safeFileName.length - 1);
    }
    if (!safeFileName) safeFileName = "cloudy-note";

    const now = new Date();
    const dateStamp = now.toLocaleDateString() + " " + now.toLocaleTimeString();
    const mdBody =
      "# " +
      rawTitle +
      "\n" +
      "> Exported from Cloudy Reader Agenda Notebook (" +
      dateStamp +
      ")\n\n" +
      (activeTab.content || "") +
      "\n";

    const blob = new Blob([mdBody], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = safeFileName + ".md";
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }, 250);

    this.flashHUDAlert(
      '<span class="hud-header">EXPORTED: <span class="hud-font-name">' +
        this.escapeHTML(safeFileName) +
        '.md</span></span><span class="hud-lore">Markdown file saved locally—ready for compatible journaling software.</span>',
    );
  },

  restoreDefaultHUD() {
    if (this.state.notesInHud) {
      const activeTab = this.getActiveJournalTab();
      const tabTitle =
        activeTab.title && activeTab.title.trim()
          ? activeTab.title.trim()
          : "Agenda Notebook";
      const rawNotes =
        activeTab.content && activeTab.content.trim()
          ? activeTab.content.trim()
          : "No items written in this tab yet. Type inside Agenda Notebook to display your live checklist or notes here.";
      const safeTitle = this.escapeHTML(tabTitle);
      const safeNotes = this.escapeHTML(rawNotes);
      const lineCount = rawNotes.split("\n").length;
      const shouldScroll = rawNotes.length > 135 || lineCount > 4;
      const effectiveChars = Math.max(rawNotes.length, lineCount * 34);
      const calmDurationSec = Math.max(
        20,
        Math.round((effectiveChars / 260) * 20),
      );

      this.setHUDText(
        '<span class="hud-header">AGENDA: <span class="hud-font-name">' +
          safeTitle +
          '</span></span><span class="hud-agenda-text">' +
          safeNotes +
          "</span>",
        "agenda",
        shouldScroll,
        calmDurationSec,
      );
    } else {
      this.setHUDText(this.originalDisclaimerText, false, false, 20);
    }
  },

  normalizeThemeId(themeId) {
    if (themeId === "emerald") return "green";
    if (themeId === "amethyst") return "purple";
    if (themeId === "papaya") return "orange";
    if (
      ["blue", "studio-pro", "green", "purple", "dark", "orange"].includes(
        themeId,
      )
    )
      return themeId;
    return "blue";
  },

  applyUIThemeToDOM(themeId) {
    const cleanId = this.normalizeThemeId(themeId);
    this.state.uiTheme = cleanId;
    document.documentElement.setAttribute("data-ui-theme", cleanId);
    const activeTheme = this.uiThemesList.find((t) => t.id === cleanId);
    if (this.nodes.activeThemeDisplay && activeTheme) {
      this.nodes.activeThemeDisplay.textContent = activeTheme.label;
    }
  },

  updateTypoControlRows(kineticVal, contrastVal) {
    const kActive =
      kineticVal !== undefined ? kineticVal : this.state.kineticFocus;
    const cActive =
      contrastVal !== undefined ? contrastVal : this.state.adaptiveContrast;
    if (this.nodes.kineticFocusRow) {
      this.nodes.kineticFocusRow.setAttribute(
        "data-state",
        kActive ? "enabled" : "disabled",
      );
    }
    if (this.nodes.adaptiveContrastRow) {
      this.nodes.adaptiveContrastRow.setAttribute(
        "data-state",
        cActive ? "enabled" : "disabled",
      );
    }
  },

  getSizeLabels() {
    const matrix = this.state.sizeMatrix || [14, 17, 22];
    return ["aA", String(matrix[0]), String(matrix[1]), String(matrix[2])];
  },

  setHUDText(htmlText, mode = false, scrollLore = false, durationSec = 20) {
    document.querySelectorAll(".disclaimer").forEach((container) => {
      const marquee = container.querySelector(".marquee-content");
      const marqueeBox = container.querySelector(".marquee-container");
      if (marquee) {
        marquee.innerHTML = htmlText;
        marquee.classList.remove("no-scroll", "scroll-lore", "scroll-agenda");
        container.classList.remove("active-tooltip", "pinned-agenda");
        marquee.style.removeProperty("--hud-scroll-y");

        const hasBox = marqueeBox && marqueeBox.clientHeight > 0;
        const rawOverflow = hasBox
          ? Math.ceil(marquee.scrollHeight - marqueeBox.clientHeight)
          : 0;

        if (mode === "agenda") {
          container.classList.add("pinned-agenda");
          if (hasBox ? rawOverflow > 2 : scrollLore) {
            marquee.classList.add("scroll-agenda");
            const finalOverflow = hasBox
              ? Math.max(
                  rawOverflow,
                  Math.ceil(marquee.scrollHeight - marqueeBox.clientHeight),
                )
              : 0;
            if (finalOverflow > 0) {
              marquee.style.setProperty(
                "--hud-scroll-y",
                "-" + (finalOverflow + 6) + "px",
              );
            }
            marquee.style.setProperty(
              "--agenda-scroll-duration",
              String(durationSec || 20) + "s",
            );
          } else {
            marquee.classList.add("no-scroll");
          }
        } else if (mode) {
          container.classList.add("active-tooltip");
          if (hasBox ? rawOverflow > 2 : scrollLore) {
            marquee.classList.add("scroll-lore");
            const finalOverflow = hasBox
              ? Math.max(
                  rawOverflow,
                  Math.ceil(marquee.scrollHeight - marqueeBox.clientHeight),
                )
              : 0;
            if (finalOverflow > 0) {
              marquee.style.setProperty(
                "--hud-scroll-y",
                "-" + (finalOverflow + 6) + "px",
              );
            }
          } else {
            marquee.classList.add("no-scroll");
          }
        }
      }
    });
  },

  flashHUDAlert(htmlText) {
    this.setHUDText(htmlText, true, false);
    if (this.hudTimeout) clearTimeout(this.hudTimeout);
    this.hudTimeout = setTimeout(() => {
      this.restoreDefaultHUD();
    }, 2200);
  },

  showFontLoreInHUD(fontIdx) {
    const idx = parseInt(fontIdx, 10) || 0;

    if (idx === 21 || idx === 22) {
      const setNum = idx - 20;
      const setData = this.state["static" + setNum] || {};
      const setName =
        setData.name && setData.name.trim() ? setData.name : "Set " + setNum;
      const fontLabel = this.customFonts[setData.font || 0] || "Native UI";
      const sizeLabel =
        setData.size > 0 ? "Size: " + setData.size : "Default Size";
      const tintVal = setData.tintIntensity || 0;
      const tintLabel =
        setData.tint && setData.tint !== "off"
          ? " | " + tintVal + "% " + setData.tint
          : "";
      const contrastLabel = setData.contrast ? " | Adaptive Contrast" : "";
      const kineticLabel = setData.kinetic ? " | Kinetic Focus" : "";
      const loreStr =
        fontLabel +
        " • " +
        sizeLabel +
        tintLabel +
        contrastLabel +
        kineticLabel;

      this.setHUDText(
        '<span class="hud-header">INFO: <span class="hud-font-name">Custom Set ' +
          setNum +
          ' — "' +
          setName +
          '"</span></span><span class="hud-lore">' +
          loreStr +
          "</span>",
        true,
        loreStr.length > 95,
      );
      return;
    }

    if (idx === 23 || idx === 24) {
      const amNum = idx - 22;
      const amData =
        this.state["autoMatch" + amNum] ||
        DEFAULT_AUTOMATCH_SETS["autoMatch" + amNum];
      const lightName = amData.light.name || "Light";
      const darkName = amData.dark.name || "Dark";
      const lightFont = this.customFonts[amData.light.font || 0] || "Native UI";
      const darkFont = this.customFonts[amData.dark.font || 0] || "Native UI";
      const lightSize = amData.light.size || "Default";
      const darkSize = amData.dark.size || "Default";
      const loreStr =
        "☼ Light BG: " +
        lightFont +
        " (" +
        lightSize +
        "px) • ☾ Dark BG: " +
        darkFont +
        " (" +
        darkSize +
        "px)";

      this.setHUDText(
        '<span class="hud-header">INFO: <span class="hud-font-name">Auto-Match ' +
          amNum +
          " (" +
          lightName +
          " ⮀ " +
          darkName +
          ')</span></span><span class="hud-lore">' +
          loreStr +
          "</span>",
        true,
        loreStr.length > 95,
      );
      return;
    }

    const fontName = this.customFonts[idx] || "Native UI";
    const zoneName = this.fontZones[idx] || "Typography";
    const story = this.themeOrigins[idx] || this.themeOrigins[0];
    this.setHUDText(
      '<span class="hud-header">INFO: <span class="hud-font-name">' +
        fontName +
        " (" +
        zoneName +
        ')</span></span><span class="hud-lore">' +
        story +
        "</span>",
      true,
      story.length > 95,
    );
  },

  updateDeckCustomButtons() {
    if (this.nodes.deckStaticName1) {
      const s1Name =
        this.state.static1 && this.state.static1.name
          ? this.state.static1.name.trim()
          : "";
      this.nodes.deckStaticName1.textContent = s1Name || "Set 1";
    }
    if (this.nodes.deckStaticName2) {
      const s2Name =
        this.state.static2 && this.state.static2.name
          ? this.state.static2.name.trim()
          : "";
      this.nodes.deckStaticName2.textContent = s2Name || "Set 2";
    }

    const amNum = this.state.activeDeckAutoMatch || 1;
    const amData =
      this.state["autoMatch" + amNum] ||
      DEFAULT_AUTOMATCH_SETS["autoMatch" + amNum];

    if (this.nodes.deckAmSetLabel) {
      this.nodes.deckAmSetLabel.textContent = "AUTO-MATCH " + amNum;
    }
    if (this.nodes.autoMatchDeckBtn) {
      this.nodes.autoMatchDeckBtn.setAttribute(
        "data-font-idx",
        String(22 + amNum),
      );
    }
    if (this.nodes.amDeckLightName && amData.light) {
      this.nodes.amDeckLightName.textContent =
        amData.light.name && amData.light.name.trim()
          ? amData.light.name.trim()
          : "Light";
    }
    if (this.nodes.amDeckDarkName && amData.dark) {
      this.nodes.amDeckDarkName.textContent =
        amData.dark.name && amData.dark.name.trim()
          ? amData.dark.name.trim()
          : "Dark";
    }

    this.highlightFontButtons(this.state.curatedThemeIndex || 0);
  },

  updateHzReadout(mode) {
    if (!this.nodes.hzReadout) return;
    const labels = ["OFF", "532HZ", "582HZ", "DUAL", "BROWN", "PULSE"];
    this.nodes.hzReadout.textContent = labels[mode] || "OFF";
  },

  wavelengthToHex(wl) {
    const w = parseInt(wl, 10) || 480;
    if (w <= 465) return "#0047FF";
    if (w <= 495) return "#00BFFF";
    if (w <= 535) return "#00FF00";
    if (w <= 565) return "#7CFF00";
    if (w <= 610) return "#FFA657";
    return "#FF0000";
  },

  kelvinToHex(kelvin) {
    const k = parseInt(kelvin, 10) || 4600;
    if (k <= 3200) return "#FF8A3D";
    if (k <= 4200) return "#FFB969";
    if (k <= 5200) return "#FFF1E0";
    return "#9CE0FF";
  },

  updateAmbientUI() {
    if (!this.nodes.ambientOverlay) return;
    this.nodes.ambientOverlay.setAttribute("data-view", this.ambient.view);

    // 1. GREEN LAMP
    this.nodes.greenZone.setAttribute("data-mode", this.ambient.greenMode);
    this.nodes.greenZone.setAttribute("data-step", this.ambient.greenStep);
    this.nodes.btnGreenCycle.classList.remove("active");
    this.nodes.btnGreenStatic.classList.remove("active");
    this.nodes.lblGreenCycle.textContent = "OFF";
    this.nodes.lblGreenStatic.textContent = "OFF";

    const greenBgEl = this.nodes.greenZone
      ? this.nodes.greenZone.querySelector(".zone-bg")
      : null;
    if (greenBgEl) {
      greenBgEl.style.animation = "none";
      greenBgEl.style.backgroundImage = "none";
      greenBgEl.style.backgroundSize = "auto";
      greenBgEl.style.filter = "none";

      if (this.ambient.greenMode === "cycle") {
        this.nodes.btnGreenCycle.classList.add("active");
        const cycleMap = { 1: "525nm", 2: "545nm", 3: "BLEND", 4: "DUAL" };
        this.nodes.lblGreenCycle.textContent = cycleMap[this.ambient.greenStep];

        if (this.ambient.greenStep === 1) {
          greenBgEl.style.backgroundColor = "#00FF00";
          greenBgEl.style.animation =
            "popupLampBreathe 8s infinite alternate ease-in-out";
        } else if (this.ambient.greenStep === 2) {
          greenBgEl.style.backgroundColor = "#7CFF00";
          greenBgEl.style.animation =
            "popupLampBreathe 8s infinite alternate ease-in-out";
        } else if (this.ambient.greenStep === 3) {
          greenBgEl.style.backgroundColor = "#00FF00";
          greenBgEl.style.animation =
            "popupGltBlend 12s infinite alternate ease-in-out";
        } else if (this.ambient.greenStep === 4) {
          greenBgEl.style.backgroundColor = "#00FF00";
          greenBgEl.style.backgroundImage =
            "conic-gradient(#7CFF00 90deg, transparent 90deg 180deg, #7CFF00 180deg 270deg, transparent 270deg)";
          greenBgEl.style.backgroundSize = "48px 48px";
          greenBgEl.style.animation =
            "popupLampBreathe 8s infinite alternate ease-in-out";
        }
      } else if (this.ambient.greenMode === "static") {
        this.nodes.btnGreenStatic.classList.add("active");
        const map = {
          1: "525 DIM",
          2: "525 MED",
          3: "525 MAX",
          4: "545 DIM",
          5: "545 MED",
          6: "545 MAX",
          7: "DUAL DIM",
          8: "DUAL MED",
          9: "DUAL MAX",
        };
        this.nodes.lblGreenStatic.innerHTML = map[
          this.ambient.greenStep
        ].replace(" ", "<br>");

        const step = this.ambient.greenStep;
        if (step >= 7) {
          greenBgEl.style.backgroundColor = "#00FF00";
          greenBgEl.style.backgroundImage =
            "conic-gradient(#7CFF00 90deg, transparent 90deg 180deg, #7CFF00 180deg 270deg, transparent 270deg)";
          greenBgEl.style.backgroundSize = "48px 48px";
        } else {
          greenBgEl.style.backgroundColor = step <= 3 ? "#00FF00" : "#7CFF00";
        }
        const luxLevels = {
          1: 0.28,
          2: 0.58,
          3: 1.0,
          4: 0.28,
          5: 0.58,
          6: 1.0,
          7: 0.28,
          8: 0.58,
          9: 1.0,
        };
        greenBgEl.style.filter = "brightness(" + luxLevels[step] + ")";
      }
    }

    // 2. BLUE LAMP
    this.nodes.blueZone.setAttribute("data-mode", this.ambient.blueMode);
    [
      this.nodes.btnBlueCoffee,
      this.nodes.btnBlueRezzed,
      this.nodes.btnBlueCycle,
    ].forEach((b) => b.classList.remove("active"));
    if (this.ambient.blueMode === "coffee")
      this.nodes.btnBlueCoffee.classList.add("active");
    if (this.ambient.blueMode === "rezzed")
      this.nodes.btnBlueRezzed.classList.add("active");
    if (this.ambient.blueMode === "cycle")
      this.nodes.btnBlueCycle.classList.add("active");

    const blueBgEl = this.nodes.blueZone
      ? this.nodes.blueZone.querySelector(".zone-bg")
      : null;
    if (blueBgEl) {
      blueBgEl.style.animation = "none";
      blueBgEl.style.backgroundImage = "none";
      blueBgEl.style.filter = "none";
      if (this.ambient.blueMode === "coffee") {
        blueBgEl.style.backgroundColor = "#00BFFF";
      } else if (this.ambient.blueMode === "rezzed") {
        blueBgEl.style.backgroundColor = "#0047FF";
        blueBgEl.style.animation =
          "popupLampBreathe 8s infinite alternate ease-in-out";
      } else if (this.ambient.blueMode === "cycle") {
        blueBgEl.style.backgroundColor = "#0047FF";
        blueBgEl.style.animation =
          "popupBltBlend 12s infinite alternate ease-in-out";
      }
    }

    // 3. AMBER LAMP
    this.nodes.amberZone.setAttribute("data-mode", this.ambient.amberMode);
    [
      this.nodes.btnAmberBreathe,
      this.nodes.btnAmberStatic,
      this.nodes.btnAmberBlend,
    ].forEach((b) => b.classList.remove("active"));
    if (this.ambient.amberMode === "breathe")
      this.nodes.btnAmberBreathe.classList.add("active");
    if (this.ambient.amberMode === "static")
      this.nodes.btnAmberStatic.classList.add("active");
    if (this.ambient.amberMode === "blend")
      this.nodes.btnAmberBlend.classList.add("active");

    const amberBgEl = this.nodes.amberZone
      ? this.nodes.amberZone.querySelector(".zone-bg")
      : null;
    if (amberBgEl) {
      amberBgEl.style.animation = "none";
      amberBgEl.style.backgroundImage = "none";
      amberBgEl.style.filter = "none";
      if (this.ambient.amberMode === "static") {
        amberBgEl.style.backgroundColor = "#FFA657";
      } else if (this.ambient.amberMode === "blend") {
        amberBgEl.style.backgroundImage =
          "radial-gradient(circle at 50% 50%, #FFA657 0%, #FF0000 82%)";
        amberBgEl.style.animation =
          "popupLampBreathe 8s infinite alternate ease-in-out";
      } else {
        amberBgEl.style.backgroundColor = "#FFA657";
        amberBgEl.style.animation =
          "popupAmberBlend 12s infinite alternate ease-in-out";
      }
    }

    // 4. LIGHT KITCHEN
    this.renderKitchenPopupBackdrop();
  },

  renderKitchenPopupBackdrop() {
    const kitchenBgEl =
      this.nodes.kitchenBg ||
      (this.nodes.kitchenZone
        ? this.nodes.kitchenZone.querySelector(".zone-bg")
        : null);
    if (!kitchenBgEl) return;

    const primaryColor = this.wavelengthToHex(this.state.kitchenWl || 480);
    const activeSlotWls = [];
    this.nodes.kitchenSlots.forEach((btn) => {
      if (btn.classList.contains("active")) {
        const parsedWl = parseInt(btn.textContent, 10);
        if (!isNaN(parsedWl)) activeSlotWls.push(parsedWl);
      }
    });

    const secondaryColor =
      activeSlotWls.length > 0
        ? this.wavelengthToHex(activeSlotWls[0])
        : this.kelvinToHex(this.state.kitchenTemp || 4600);
    const tertiaryColor =
      activeSlotWls.length > 1
        ? this.wavelengthToHex(activeSlotWls[activeSlotWls.length - 1])
        : this.kelvinToHex(this.state.kitchenTemp || 4600);
    const outerColor = this.kelvinToHex(this.state.kitchenTemp || 4600);

    const gradientStr =
      "radial-gradient(circle at 50% 50%, " +
      primaryColor +
      " 0%, " +
      secondaryColor +
      " 38%, " +
      tertiaryColor +
      " 72%, " +
      outerColor +
      " 100%)";

    kitchenBgEl.style.backgroundImage = gradientStr;
    kitchenBgEl.style.animation =
      "popupLampBreathe " +
      (this.state.kitchenRhythm || 12) +
      "s infinite alternate ease-in-out";

    if (!this.kitchenPulseTick) {
      this.kitchenPulseTick = setInterval(() => {
        if (
          !this.nodes.ambientOverlay ||
          !this.nodes.ambientOverlay.classList.contains("active")
        ) {
          return;
        }
        const rhythmSec = Math.max(4, this.state.kitchenRhythm || 12);
        const nowSec = (Date.now() / 1000) % (rhythmSec * 2);
        const norm =
          nowSec <= rhythmSec
            ? nowSec / rhythmSec
            : 1 - (nowSec - rhythmSec) / rhythmSec;
        const pct = Math.round(22 + norm * 78);
        if (this.nodes.kReadoutIntensity) {
          this.nodes.kReadoutIntensity.textContent = pct + "%";
        }
        if (this.nodes.kReadoutPhase) {
          this.nodes.kReadoutPhase.textContent =
            nowSec <= rhythmSec ? "Inhale / Peak" : "Exhale / Calm";
        }
      }, 400);
    }
  },

  populateFontAndSizeSelects(
    fontSelectEl,
    sizeSelectEl,
    selectedFont,
    selectedSize,
  ) {
    if (fontSelectEl) {
      fontSelectEl.innerHTML = "";
      this.customFonts.forEach((fontLabel, index) => {
        const opt = document.createElement("option");
        opt.value = index;
        opt.textContent = fontLabel;
        if (index === selectedFont) opt.selected = true;
        fontSelectEl.appendChild(opt);
      });
      fontSelectEl.classList.toggle("active", selectedFont > 0);
    }

    if (sizeSelectEl) {
      sizeSelectEl.innerHTML = '<option value="0">Size: Default</option>';
      for (let i = 8; i <= 30; i++) {
        const opt = document.createElement("option");
        opt.value = i;
        opt.textContent = "Size: " + i;
        if (i === selectedSize) opt.selected = true;
        sizeSelectEl.appendChild(opt);
      }
      sizeSelectEl.classList.toggle("active", selectedSize > 0);
    }
  },

  renderStaticSetVaultUI() {
    const setNum = this.state.activeStaticSet || 1;
    const setKey = "static" + setNum;
    const data = this.state[setKey] || DEFAULT_STATIC_SETS[setKey];

    if (this.nodes.customSetLabel) {
      this.nodes.customSetLabel.textContent = "CUSTOM SET " + setNum;
    }
    if (this.nodes.cName) {
      this.nodes.cName.value = data.name || "";
      this.nodes.cName.classList.toggle(
        "has-label",
        !!(data.name && data.name.trim()),
      );
    }

    this.populateFontAndSizeSelects(
      this.nodes.cFont,
      this.nodes.cSize,
      data.font || 0,
      data.size || 0,
    );

    if (this.nodes.cTheme) {
      this.nodes.cTheme.textContent =
        this.customThemes[data.theme || 0] || this.customThemes[0];
      this.nodes.cTheme.classList.toggle("active", (data.theme || 0) > 0);
    }
    if (this.nodes.cKinetic) {
      this.nodes.cKinetic.classList.toggle("active", !!data.kinetic);
    }
    if (this.nodes.cContrast) {
      this.nodes.cContrast.classList.toggle("active", !!data.contrast);
    }
    if (this.nodes.cTint) {
      const tMode = data.tint || "off";
      this.nodes.cTint.textContent =
        "Tint: " + tMode.charAt(0).toUpperCase() + tMode.slice(1);
      this.nodes.cTint.classList.toggle("active", tMode !== "off");
    }
    if (this.nodes.cTintSlider && this.nodes.cTintVal) {
      const tInt = data.tintIntensity !== undefined ? data.tintIntensity : 0;
      this.nodes.cTintSlider.value = tInt;
      this.nodes.cTintVal.textContent = tInt + "%";
      const gaugeContainer =
        this.nodes.cTintSlider.closest(".custom-tint-gauge");
      if (gaugeContainer) {
        gaugeContainer.classList.toggle(
          "active",
          (data.tint || "off") !== "off",
        );
      }
    }
  },

  renderAutoMatchVaultUI() {
    const amNum = this.state.activeVaultAutoMatch || 1;
    const side = this.state.activeVaultAmSide || "light";
    const amPair =
      this.state["autoMatch" + amNum] ||
      DEFAULT_AUTOMATCH_SETS["autoMatch" + amNum];
    const sideData = amPair[side] || amPair.light;

    if (this.nodes.amVaultLabel) {
      this.nodes.amVaultLabel.textContent = "AUTO-MATCH " + amNum;
    }
    if (this.nodes.amSideToggleBtn) {
      this.nodes.amSideToggleBtn.setAttribute("data-side", side);
      this.nodes.amSideToggleBtn.textContent =
        side === "light" ? "☼ LIGHT" : "☾ DARK";
    }
    if (this.nodes.amName) {
      this.nodes.amName.value = sideData.name || "";
      this.nodes.amName.classList.toggle(
        "has-label",
        !!(sideData.name && sideData.name.trim()),
      );
    }

    this.populateFontAndSizeSelects(
      this.nodes.amFont,
      this.nodes.amSize,
      sideData.font || 0,
      sideData.size || 0,
    );

    if (this.nodes.amTheme) {
      const sharedTheme = amPair.theme || 0;
      this.nodes.amTheme.textContent =
        this.customThemes[sharedTheme] || this.customThemes[0];
      this.nodes.amTheme.classList.toggle("active", sharedTheme > 0);
    }
    if (this.nodes.amKinetic) {
      this.nodes.amKinetic.classList.toggle("active", !!sideData.kinetic);
    }
    if (this.nodes.amContrast) {
      this.nodes.amContrast.classList.toggle("active", !!sideData.contrast);
    }
    if (this.nodes.amTint) {
      const tMode = sideData.tint || "off";
      this.nodes.amTint.textContent =
        "Tint: " + tMode.charAt(0).toUpperCase() + tMode.slice(1);
      this.nodes.amTint.classList.toggle("active", tMode !== "off");
    }
    if (this.nodes.amTintSlider && this.nodes.amTintVal) {
      const tInt =
        sideData.tintIntensity !== undefined ? sideData.tintIntensity : 0;
      this.nodes.amTintSlider.value = tInt;
      this.nodes.amTintVal.textContent = tInt + "%";
      if (this.nodes.amTintGauge) {
        this.nodes.amTintGauge.classList.toggle(
          "active",
          (sideData.tint || "off") !== "off",
        );
      }
    }
  },

  highlightFontButtons(selectedIdx) {
    document.querySelectorAll(".font-btn").forEach((b) => {
      const idx = parseInt(b.getAttribute("data-font-idx"), 10);
      b.classList.toggle("active", idx === selectedIdx);
    });
  },

  syncMainDeckIndicatorsFromLoadout(loadoutData, themeIndex) {
    if (!loadoutData) return;

    if (themeIndex > 0) {
      this.applyUIThemeToDOM(THEME_ID_MAP[themeIndex]);
    } else {
      this.applyUIThemeToDOM(this.state.previousUiTheme || "blue");
    }

    this.updateTypoControlRows(!!loadoutData.kinetic, !!loadoutData.contrast);

    if (this.nodes.fontModeCycleBtn) {
      if (loadoutData.size && loadoutData.size > 0) {
        this.nodes.fontModeCycleBtn.textContent = String(loadoutData.size);
        this.nodes.fontModeCycleBtn.classList.add("active-mode");
      } else {
        this.nodes.fontModeCycleBtn.textContent = "aA";
        this.nodes.fontModeCycleBtn.classList.remove("active-mode");
      }
    }

    if (loadoutData.tint && loadoutData.tint !== "off") {
      const tInt =
        loadoutData.tintIntensity !== undefined
          ? loadoutData.tintIntensity
          : 20;
      if (this.nodes.shieldSlider) {
        this.nodes.shieldSlider.value = tInt;
        this.nodes.intensityDisplay.textContent = tInt + "%";
      }
      this.updateTintCycleUI(loadoutData.tint);
    } else {
      if (this.nodes.shieldSlider) {
        this.nodes.shieldSlider.value = 0;
        this.nodes.intensityDisplay.textContent = "0%";
      }
      this.updateTintCycleUI("off");
    }
  },

  syncAutoMatchReadoutWithActiveTab(amPair) {
    if (!amPair) return;
    const applySideReadout = (isDark) => {
      this.activeTabIsDark = !!isDark;
      if (this.nodes.amDeckLightCard && this.nodes.amDeckDarkCard) {
        this.nodes.amDeckLightCard.classList.toggle(
          "active-side",
          !this.activeTabIsDark,
        );
        this.nodes.amDeckDarkCard.classList.toggle(
          "active-side",
          this.activeTabIsDark,
        );
      }
      const activeSide = this.activeTabIsDark ? amPair.dark : amPair.light;
      this.syncMainDeckIndicatorsFromLoadout(activeSide, amPair.theme || 0);
    };

    if (typeof chrome !== "undefined" && chrome.tabs) {
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs && tabs[0] && tabs[0].id) {
          chrome.tabs.sendMessage(
            tabs[0].id,
            { action: "queryTabTheme" },
            (resp) => {
              if (chrome.runtime.lastError || !resp) {
                applySideReadout(false);
                return;
              }
              applySideReadout(!!resp.isDarkPage);
            },
          );
        } else {
          applySideReadout(false);
        }
      });
    } else {
      applySideReadout(false);
    }
  },

  getActivePresetTarget() {
    const idx = this.state.curatedThemeIndex || 0;
    if (idx === 21 || idx === 22) {
      return this.state["static" + (idx - 20)];
    }
    if (idx === 23 || idx === 24) {
      const amPair = this.state["autoMatch" + (idx - 22)];
      if (amPair) {
        return this.activeTabIsDark ? amPair.dark : amPair.light;
      }
    }
    return null;
  },

  activateCustomOrAutoMatch(selectedIdx) {
    this.state.curatedThemeIndex = selectedIdx;
    this.highlightFontButtons(selectedIdx);

    if (selectedIdx === 21 || selectedIdx === 22) {
      if (this.nodes.amDeckLightCard && this.nodes.amDeckDarkCard) {
        this.nodes.amDeckLightCard.classList.remove("active-side");
        this.nodes.amDeckDarkCard.classList.remove("active-side");
      }
      const setNum = selectedIdx - 20;
      const staticData = this.state["static" + setNum];
      if (staticData) {
        this.syncMainDeckIndicatorsFromLoadout(
          staticData,
          staticData.theme || 0,
        );
      }
    } else if (selectedIdx === 23 || selectedIdx === 24) {
      const amNum = selectedIdx - 22;
      this.state.activeDeckAutoMatch = amNum;
      const amPair = this.state["autoMatch" + amNum];
      if (amPair) {
        this.syncAutoMatchReadoutWithActiveTab(amPair);
      }
    }

    this.lockDownSilo();
  },

  bindEvents() {
    this.nodes.accordionHeaders.forEach((header) => {
      header.addEventListener("click", (e) => {
        e.stopPropagation();
        const targetId = header.getAttribute("data-acc-target");
        if (targetId) {
          this.toggleAccordion(targetId);
        }
      });
    });

    if (this.nodes.createCustomSetBtn) {
      this.nodes.createCustomSetBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.toggleAccordion("accCustomization", true);
      });
    }

    if (this.nodes.journalAddTabBtn) {
      this.nodes.journalAddTabBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.ensureJournalTabsInitialized();
        if (this.state.journalTabs.length >= MAX_JOURNAL_TABS) return;
        const nextNum = this.state.journalTabs.length + 1;
        const newId = Date.now();
        this.state.journalTabs.push({
          id: newId,
          title: "Entry " + nextNum,
          content: "",
        });
        this.state.activeJournalTabId = newId;
        this.renderJournalUI();
        if (this.state.notesInHud) this.restoreDefaultHUD();
        if (typeof chrome !== "undefined" && chrome.storage) {
          chrome.storage.local.set({ CloudyReader_ActiveManifest: this.state });
        }
      });
    }

    if (this.nodes.journalExpandBtn) {
      this.nodes.journalExpandBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isExpanded =
          document.documentElement.classList.toggle("expanded-journal");
        document.body.classList.toggle("expanded-journal", isExpanded);
        this.nodes.journalExpandBtn.classList.toggle("active", isExpanded);
        this.nodes.html.style.width = isExpanded ? "760px" : "560px";
        document.body.style.width = isExpanded ? "760px" : "560px";
      });
    }

    if (this.nodes.journalTabTitleInput) {
      this.nodes.journalTabTitleInput.addEventListener("input", (e) => {
        const activeTab = this.getActiveJournalTab();
        activeTab.title = (e.target.value || "").substring(0, 22);
        const activeBtn = this.nodes.journalTabsList
          ? this.nodes.journalTabsList.querySelector(".journal-ear-tab.active")
          : null;
        if (activeBtn) {
          activeBtn.textContent =
            activeTab.title && activeTab.title.trim()
              ? activeTab.title.trim()
              : "Untitled";
        }
        if (this.state.notesInHud) {
          this.restoreDefaultHUD();
        }
        if (typeof chrome !== "undefined" && chrome.storage) {
          chrome.storage.local.set({ CloudyReader_ActiveManifest: this.state });
        }
      });
    }

    if (this.nodes.journalExportMdBtn) {
      this.nodes.journalExportMdBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.exportActiveTabToMarkdown();
      });
    }

    if (this.nodes.journalDeleteTabBtn) {
      this.nodes.journalDeleteTabBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.ensureJournalTabsInitialized();
        if (this.state.journalTabs.length <= 1) {
          this.state.journalTabs[0].title = "Daily Agenda";
          this.state.journalTabs[0].content = "";
        } else {
          const currentId = this.state.activeJournalTabId;
          this.state.journalTabs = this.state.journalTabs.filter(
            (t) => t.id !== currentId,
          );
          this.state.activeJournalTabId = this.state.journalTabs[0].id;
        }
        this.renderJournalUI();
        if (this.state.notesInHud) {
          this.restoreDefaultHUD();
        }
        if (typeof chrome !== "undefined" && chrome.storage) {
          chrome.storage.local.set({ CloudyReader_ActiveManifest: this.state });
        }
      });
    }

    if (this.nodes.cloudyNotesArea) {
      this.nodes.cloudyNotesArea.addEventListener("input", (e) => {
        const cleanVal = (e.target.value || "").substring(0, MAX_NOTES_CHARS);
        if (e.target.value !== cleanVal) {
          e.target.value = cleanVal;
        }
        const activeTab = this.getActiveJournalTab();
        activeTab.content = cleanVal;
        this.state.userNotes = cleanVal;
        this.updateNotesCounter(cleanVal);
        if (this.state.notesInHud) {
          this.restoreDefaultHUD();
        }
        if (typeof chrome !== "undefined" && chrome.storage) {
          chrome.storage.local.set({ CloudyReader_ActiveManifest: this.state });
        }
      });
    }

    if (this.nodes.notesHudToggleBtn) {
      this.nodes.notesHudToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.state.notesInHud = !this.state.notesInHud;
        this.renderNotesHudBtn();
        this.restoreDefaultHUD();
        if (typeof chrome !== "undefined" && chrome.storage) {
          chrome.storage.local.set({ CloudyReader_ActiveManifest: this.state });
        }
      });
    }

    this.nodes.lampQuickBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const targetLamp = btn.getAttribute("data-lamp-Quick") || "hub";
        this.ambient.view = targetLamp;
        this.nodes.ambientOverlay.classList.add("active");
        this.updateAmbientUI();
      });
    });

    document.querySelectorAll("[data-tooltip]").forEach((el) => {
      el.addEventListener("mouseenter", (e) => {
        if (
          e.currentTarget.id === "notesHudToggleBtn" &&
          this.state.notesInHud
        ) {
          return;
        }
        const rawTip = e.currentTarget.getAttribute("data-tooltip") || "";
        if (rawTip.includes(":")) {
          const parts = rawTip.split(":");
          const title = parts.shift().trim();
          const body = parts.join(":").trim();
          this.setHUDText(
            '<span class="hud-header">INFO: <span class="hud-font-name">' +
              title +
              '</span></span><span class="hud-lore">' +
              body +
              "</span>",
            true,
            body.length > 95,
          );
        } else {
          this.setHUDText(
            '<span class="hud-header">INFO: <span class="hud-font-name">System Control</span></span><span class="hud-lore">' +
              rawTip +
              "</span>",
            true,
            rawTip.length > 95,
          );
        }
      });
      el.addEventListener("mouseleave", () => {
        this.restoreDefaultHUD();
      });
    });

    const cycleTheme = (direction) => {
      let currentIndex = this.uiThemesList.findIndex(
        (t) => t.id === this.state.uiTheme,
      );
      if (currentIndex === -1) currentIndex = 0;
      let nextIndex =
        (currentIndex + direction + this.uiThemesList.length) %
        this.uiThemesList.length;

      const nextThemeId = this.uiThemesList[nextIndex].id;
      this.state.previousUiTheme = nextThemeId;
      this.applyUIThemeToDOM(nextThemeId);
      this.lockDownSilo();
    };

    this.nodes.themePrev.addEventListener("click", (e) => {
      e.stopPropagation();
      cycleTheme(-1);
    });
    this.nodes.themeNext.addEventListener("click", (e) => {
      e.stopPropagation();
      cycleTheme(1);
    });

    const cycleDeckAutoMatch = () => {
      let current = this.state.activeDeckAutoMatch || 1;
      current = current === 1 ? 2 : 1;
      this.state.activeDeckAutoMatch = current;
      this.updateDeckCustomButtons();

      if (
        this.state.curatedThemeIndex === 23 ||
        this.state.curatedThemeIndex === 24
      ) {
        this.activateCustomOrAutoMatch(22 + current);
      } else {
        this.lockDownSilo();
      }
      this.showFontLoreInHUD(22 + current);
    };

    if (this.nodes.deckAmPrev) {
      this.nodes.deckAmPrev.addEventListener("click", (e) => {
        e.stopPropagation();
        cycleDeckAutoMatch();
      });
    }
    if (this.nodes.deckAmNext) {
      this.nodes.deckAmNext.addEventListener("click", (e) => {
        e.stopPropagation();
        cycleDeckAutoMatch();
      });
    }

    const cycleStaticVaultSet = () => {
      this.state.activeStaticSet = this.state.activeStaticSet === 1 ? 2 : 1;
      this.renderStaticSetVaultUI();
      this.lockDownSilo();
    };

    this.nodes.customSetPrev.addEventListener("click", (e) => {
      e.stopPropagation();
      cycleStaticVaultSet();
    });
    this.nodes.customSetNext.addEventListener("click", (e) => {
      e.stopPropagation();
      cycleStaticVaultSet();
    });

    if (this.nodes.customSetBtn) {
      this.nodes.customSetBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.state.static1 = JSON.parse(
          JSON.stringify(DEFAULT_STATIC_SETS.static1),
        );
        this.state.static2 = JSON.parse(
          JSON.stringify(DEFAULT_STATIC_SETS.static2),
        );
        this.renderStaticSetVaultUI();
        this.updateDeckCustomButtons();
        if (
          this.state.curatedThemeIndex === 21 ||
          this.state.curatedThemeIndex === 22
        ) {
          this.activateCustomOrAutoMatch(this.state.curatedThemeIndex);
        } else {
          this.lockDownSilo();
        }
        this.flashHUDAlert(
          '<span class="hud-header">INFO: <span class="hud-font-name">Static Sets Reset</span></span><span class="hud-lore">Static Sets 1 & 2 restored to factory Streamline and E-Reader (Blue UI) defaults.</span>',
        );
      });
    }

    if (this.nodes.cName) {
      this.nodes.cName.addEventListener("input", (e) => {
        const setKey = "static" + (this.state.activeStaticSet || 1);
        this.state[setKey].name = e.target.value.substring(0, 20);
        this.nodes.cName.classList.toggle(
          "has-label",
          !!(e.target.value && e.target.value.trim()),
        );
        this.updateDeckCustomButtons();
        this.lockDownSilo();
      });
    }

    this.nodes.cFont.addEventListener("change", (e) => {
      const setNum = this.state.activeStaticSet || 1;
      const setKey = "static" + setNum;
      const selectedFontIdx = parseInt(e.target.value, 10);
      this.state[setKey].font = selectedFontIdx;
      this.nodes.cFont.classList.toggle("active", selectedFontIdx > 0);
      this.showFontLoreInHUD(20 + setNum);
      this.lockDownSilo();
    });

    this.nodes.cSize.addEventListener("change", (e) => {
      const setNum = this.state.activeStaticSet || 1;
      const setKey = "static" + setNum;
      this.state[setKey].size = parseInt(e.target.value, 10);
      this.nodes.cSize.classList.toggle("active", this.state[setKey].size > 0);
      if (this.state.curatedThemeIndex === 20 + setNum) {
        this.syncMainDeckIndicatorsFromLoadout(
          this.state[setKey],
          this.state[setKey].theme || 0,
        );
      }
      this.lockDownSilo();
    });

    this.nodes.cTheme.addEventListener("click", () => {
      const setNum = this.state.activeStaticSet || 1;
      const setKey = "static" + setNum;
      this.state[setKey].theme =
        ((this.state[setKey].theme || 0) + 1) % this.customThemes.length;
      this.renderStaticSetVaultUI();

      if (this.state.curatedThemeIndex === 20 + setNum) {
        if (this.state[setKey].theme > 0) {
          this.applyUIThemeToDOM(THEME_ID_MAP[this.state[setKey].theme]);
        } else {
          this.applyUIThemeToDOM(this.state.previousUiTheme || "blue");
        }
      }
      this.lockDownSilo();
    });

    this.nodes.cKinetic.addEventListener("click", () => {
      const setNum = this.state.activeStaticSet || 1;
      const setKey = "static" + setNum;
      this.state[setKey].kinetic = !this.state[setKey].kinetic;
      this.renderStaticSetVaultUI();
      if (this.state.curatedThemeIndex === 20 + setNum) {
        this.syncMainDeckIndicatorsFromLoadout(
          this.state[setKey],
          this.state[setKey].theme || 0,
        );
      }
      this.lockDownSilo();
    });

    this.nodes.cContrast.addEventListener("click", () => {
      const setNum = this.state.activeStaticSet || 1;
      const setKey = "static" + setNum;
      this.state[setKey].contrast = !this.state[setKey].contrast;
      this.renderStaticSetVaultUI();
      if (this.state.curatedThemeIndex === 20 + setNum) {
        this.syncMainDeckIndicatorsFromLoadout(
          this.state[setKey],
          this.state[setKey].theme || 0,
        );
      }
      this.lockDownSilo();
    });

    this.nodes.cTint.addEventListener("click", () => {
      const setNum = this.state.activeStaticSet || 1;
      const setKey = "static" + setNum;
      let currentTint = this.state[setKey].tint || "off";
      let nextTint =
        TINT_MODES[(TINT_MODES.indexOf(currentTint) + 1) % TINT_MODES.length];
      this.state[setKey].tint = nextTint;
      if (nextTint !== "off" && !this.state[setKey].tintIntensity) {
        this.state[setKey].tintIntensity = 20;
      }
      this.renderStaticSetVaultUI();
      if (this.state.curatedThemeIndex === 20 + setNum) {
        this.syncMainDeckIndicatorsFromLoadout(
          this.state[setKey],
          this.state[setKey].theme || 0,
        );
      }
      this.lockDownSilo();
    });

    this.nodes.cTintSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      this.nodes.cTintVal.textContent = val + "%";
      const setNum = this.state.activeStaticSet || 1;
      const setKey = "static" + setNum;
      this.state[setKey].tintIntensity = val;
      if (this.state.curatedThemeIndex === 20 + setNum) {
        this.syncMainDeckIndicatorsFromLoadout(
          this.state[setKey],
          this.state[setKey].theme || 0,
        );
      }
      this.lockDownSilo();
    });

    const cycleAutoMatchVaultSet = () => {
      this.state.activeVaultAutoMatch =
        this.state.activeVaultAutoMatch === 1 ? 2 : 1;
      this.renderAutoMatchVaultUI();
      this.lockDownSilo();
    };

    if (this.nodes.amVaultPrev) {
      this.nodes.amVaultPrev.addEventListener("click", (e) => {
        e.stopPropagation();
        cycleAutoMatchVaultSet();
      });
    }
    if (this.nodes.amVaultNext) {
      this.nodes.amVaultNext.addEventListener("click", (e) => {
        e.stopPropagation();
        cycleAutoMatchVaultSet();
      });
    }

    if (this.nodes.amSideToggleBtn) {
      this.nodes.amSideToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.state.activeVaultAmSide =
          this.state.activeVaultAmSide === "light" ? "dark" : "light";
        this.renderAutoMatchVaultUI();
      });
    }

    if (this.nodes.amResetBtn) {
      this.nodes.amResetBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.state.autoMatch1 = JSON.parse(
          JSON.stringify(DEFAULT_AUTOMATCH_SETS.autoMatch1),
        );
        this.state.autoMatch2 = JSON.parse(
          JSON.stringify(DEFAULT_AUTOMATCH_SETS.autoMatch2),
        );
        this.renderAutoMatchVaultUI();
        this.updateDeckCustomButtons();
        if (
          this.state.curatedThemeIndex === 23 ||
          this.state.curatedThemeIndex === 24
        ) {
          this.activateCustomOrAutoMatch(this.state.curatedThemeIndex);
        } else {
          this.lockDownSilo();
        }
        this.flashHUDAlert(
          '<span class="hud-header">INFO: <span class="hud-font-name">Auto-Match Sets Reset</span></span><span class="hud-lore">Auto-Match 1 & 2 restored to factory Light & Dark (Orange UI) loadouts.</span>',
        );
      });
    }

    if (this.nodes.amName) {
      this.nodes.amName.addEventListener("input", (e) => {
        const amKey = "autoMatch" + (this.state.activeVaultAutoMatch || 1);
        const side = this.state.activeVaultAmSide || "light";
        this.state[amKey][side].name = e.target.value.substring(0, 20);
        this.nodes.amName.classList.toggle(
          "has-label",
          !!(e.target.value && e.target.value.trim()),
        );
        this.updateDeckCustomButtons();
        this.lockDownSilo();
      });
    }

    if (this.nodes.amFont) {
      this.nodes.amFont.addEventListener("change", (e) => {
        const amNum = this.state.activeVaultAutoMatch || 1;
        const amKey = "autoMatch" + amNum;
        const side = this.state.activeVaultAmSide || "light";
        this.state[amKey][side].font = parseInt(e.target.value, 10);
        this.renderAutoMatchVaultUI();
        this.showFontLoreInHUD(22 + amNum);
        this.lockDownSilo();
      });
    }

    if (this.nodes.amSize) {
      this.nodes.amSize.addEventListener("change", (e) => {
        const amNum = this.state.activeVaultAutoMatch || 1;
        const amKey = "autoMatch" + amNum;
        const side = this.state.activeVaultAmSide || "light";
        this.state[amKey][side].size = parseInt(e.target.value, 10);
        this.renderAutoMatchVaultUI();
        if (this.state.curatedThemeIndex === 22 + amNum) {
          this.syncAutoMatchReadoutWithActiveTab(this.state[amKey]);
        }
        this.lockDownSilo();
      });
    }

    if (this.nodes.amTheme) {
      this.nodes.amTheme.addEventListener("click", () => {
        const amNum = this.state.activeVaultAutoMatch || 1;
        const amKey = "autoMatch" + amNum;
        this.state[amKey].theme =
          ((this.state[amKey].theme || 0) + 1) % this.customThemes.length;
        this.renderAutoMatchVaultUI();

        if (this.state.curatedThemeIndex === 22 + amNum) {
          if (this.state[amKey].theme > 0) {
            this.applyUIThemeToDOM(THEME_ID_MAP[this.state[amKey].theme]);
          } else {
            this.applyUIThemeToDOM(this.state.previousUiTheme || "blue");
          }
        }
        this.lockDownSilo();
      });
    }

    if (this.nodes.amKinetic) {
      this.nodes.amKinetic.addEventListener("click", () => {
        const amNum = this.state.activeVaultAutoMatch || 1;
        const amKey = "autoMatch" + amNum;
        const side = this.state.activeVaultAmSide || "light";
        this.state[amKey][side].kinetic = !this.state[amKey][side].kinetic;
        this.renderAutoMatchVaultUI();
        if (this.state.curatedThemeIndex === 22 + amNum) {
          this.syncAutoMatchReadoutWithActiveTab(this.state[amKey]);
        }
        this.lockDownSilo();
      });
    }

    if (this.nodes.amContrast) {
      this.nodes.amContrast.addEventListener("click", () => {
        const amNum = this.state.activeVaultAutoMatch || 1;
        const amKey = "autoMatch" + amNum;
        const side = this.state.activeVaultAmSide || "light";
        this.state[amKey][side].contrast = !this.state[amKey][side].contrast;
        this.renderAutoMatchVaultUI();
        if (this.state.curatedThemeIndex === 22 + amNum) {
          this.syncAutoMatchReadoutWithActiveTab(this.state[amKey]);
        }
        this.lockDownSilo();
      });
    }

    if (this.nodes.amTint) {
      this.nodes.amTint.addEventListener("click", () => {
        const amNum = this.state.activeVaultAutoMatch || 1;
        const amKey = "autoMatch" + amNum;
        const side = this.state.activeVaultAmSide || "light";
        let currentTint = this.state[amKey][side].tint || "off";
        let nextTint =
          TINT_MODES[(TINT_MODES.indexOf(currentTint) + 1) % TINT_MODES.length];
        this.state[amKey][side].tint = nextTint;
        if (nextTint !== "off" && !this.state[amKey][side].tintIntensity) {
          this.state[amKey][side].tintIntensity = 20;
        }
        this.renderAutoMatchVaultUI();
        if (this.state.curatedThemeIndex === 22 + amNum) {
          this.syncAutoMatchReadoutWithActiveTab(this.state[amKey]);
        }
        this.lockDownSilo();
      });
    }

    if (this.nodes.amTintSlider) {
      this.nodes.amTintSlider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value, 10);
        this.nodes.amTintVal.textContent = val + "%";
        const amNum = this.state.activeVaultAutoMatch || 1;
        const amKey = "autoMatch" + amNum;
        const side = this.state.activeVaultAmSide || "light";
        this.state[amKey][side].tintIntensity = val;
        if (this.state.curatedThemeIndex === 22 + amNum) {
          this.syncAutoMatchReadoutWithActiveTab(this.state[amKey]);
        }
        this.lockDownSilo();
      });
    }

    if (this.nodes.kineticFocusRow) {
      this.nodes.kineticFocusRow.addEventListener("click", (e) => {
        e.stopPropagation();
        const presetTarget = this.getActivePresetTarget();
        if (presetTarget) {
          presetTarget.kinetic = !presetTarget.kinetic;
          this.updateTypoControlRows(
            presetTarget.kinetic,
            presetTarget.contrast,
          );
          this.renderStaticSetVaultUI();
          this.renderAutoMatchVaultUI();
        } else {
          this.state.kineticFocus = !this.state.kineticFocus;
          this.updateTypoControlRows();
        }
        this.lockDownSilo();
      });
    }

    if (this.nodes.adaptiveContrastRow) {
      this.nodes.adaptiveContrastRow.addEventListener("click", (e) => {
        e.stopPropagation();
        const presetTarget = this.getActivePresetTarget();
        if (presetTarget) {
          presetTarget.contrast = !presetTarget.contrast;
          this.updateTypoControlRows(
            presetTarget.kinetic,
            presetTarget.contrast,
          );
          this.renderStaticSetVaultUI();
          this.renderAutoMatchVaultUI();
        } else {
          this.state.adaptiveContrast = !this.state.adaptiveContrast;
          this.updateTypoControlRows();
        }
        this.lockDownSilo();
      });
    }

    const cycleFontSize = (e) => {
      e.stopPropagation();
      const labels = this.getSizeLabels();
      let nextIndex = ((this.state.fontSizeIndex || 0) + 1) % labels.length;
      this.state.fontSizeIndex = nextIndex;

      const presetTarget = this.getActivePresetTarget();
      if (presetTarget) {
        const matrix = this.state.sizeMatrix || [14, 17, 22];
        presetTarget.size = nextIndex === 0 ? 0 : matrix[nextIndex - 1];
        this.renderStaticSetVaultUI();
        this.renderAutoMatchVaultUI();
      }

      if (this.nodes.fontModeCycleBtn) {
        this.nodes.fontModeCycleBtn.textContent = labels[nextIndex];
        this.nodes.fontModeCycleBtn.classList.toggle(
          "active-mode",
          nextIndex !== 0,
        );
      }
      this.lockDownSilo();
    };

    if (this.nodes.fontSizeControlRow) {
      this.nodes.fontSizeControlRow.addEventListener("click", cycleFontSize);
    }

    this.nodes.masterPowerBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (typeof chrome !== "undefined" && chrome.storage) {
        chrome.storage.local.remove(["CloudyReader_ActiveManifest"], () => {
          this.flashHUDAlert(
            '<span class="hud-header">INFO: <span class="hud-font-name">Master System Reset</span></span><span class="hud-lore">All sensory modifications cleared. Reloading native view...</span>',
          );
          setTimeout(() => {
            chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
              if (tabs[0]) chrome.tabs.reload(tabs[0].id);
            });
            window.close();
          }, 1200);
        });
      }
    });

    this.nodes.ambientToggle.addEventListener("click", () => {
      this.ambient.view = "hub";
      this.nodes.ambientOverlay.classList.add("active");
      this.updateAmbientUI();
    });

    this.nodes.btnAmbientBack.addEventListener("click", () => {
      this.nodes.html.style.width = "560px";
      document.body.style.width = "560px";
      document.documentElement.classList.remove("expanded-lamp");
      document.body.classList.remove("expanded-lamp");
      this.nodes.ambientOverlay.classList.remove("active");
      if (document.querySelector(".glt-close-text")) {
        document.querySelector(".glt-close-text").textContent =
          "Click screen to return to Hub";
      }
    });

    document.querySelectorAll(".hub-enter-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (e.target.closest("#greenZone")) this.ambient.view = "green";
        else if (e.target.closest("#blueZone")) this.ambient.view = "blue";
        else if (e.target.closest("#amberZone")) this.ambient.view = "amber";
        else if (e.target.closest("#kitchenZone"))
          this.ambient.view = "kitchen";
        this.updateAmbientUI();
      });
    });

    this.nodes.greenZone.addEventListener("click", () => {
      if (this.ambient.view === "hub") {
        this.ambient.view = "green";
        this.updateAmbientUI();
      }
    });
    this.nodes.blueZone.addEventListener("click", () => {
      if (this.ambient.view === "hub") {
        this.ambient.view = "blue";
        this.updateAmbientUI();
      }
    });
    this.nodes.amberZone.addEventListener("click", () => {
      if (this.ambient.view === "hub") {
        this.ambient.view = "amber";
        this.updateAmbientUI();
      }
    });

    const closeTextEl = document.querySelector(".glt-close-text");
    if (closeTextEl) {
      closeTextEl.addEventListener("click", (e) => {
        e.stopPropagation();
        if (document.documentElement.classList.contains("expanded-lamp")) {
          document.documentElement.classList.remove("expanded-lamp");
          document.body.classList.remove("expanded-lamp");
          this.nodes.html.style.width = "560px";
          document.body.style.width = "560px";
          closeTextEl.textContent = "Click screen to return to Hub";
        } else {
          this.ambient.view = "hub";
          this.updateAmbientUI();
        }
      });
    }

    this.nodes.lampClickLayers.forEach((layer) => {
      layer.addEventListener("click", (e) => {
        e.stopPropagation();
        if (document.documentElement.classList.contains("expanded-lamp")) {
          document.documentElement.classList.remove("expanded-lamp");
          document.body.classList.remove("expanded-lamp");
          this.nodes.html.style.width = "560px";
          document.body.style.width = "560px";
          if (document.querySelector(".glt-close-text")) {
            document.querySelector(".glt-close-text").textContent =
              "Click screen to return to Hub";
          }
        } else {
          this.ambient.view = "hub";
          this.updateAmbientUI();
        }
      });
    });

    [
      this.nodes.btnGreenCycle,
      this.nodes.btnGreenStatic,
      this.nodes.btnBlueCoffee,
      this.nodes.btnBlueRezzed,
      this.nodes.btnBlueCycle,
      this.nodes.btnAmberBreathe,
      this.nodes.btnAmberStatic,
      this.nodes.btnAmberBlend,
      this.nodes.ambientExpandBtn,
      this.nodes.ambientFullScreenBtn,
    ].forEach((el) => {
      if (el) el.addEventListener("click", (e) => e.stopPropagation());
    });

    this.nodes.ambientExpandBtn.addEventListener("click", () => {
      document.documentElement.classList.add("expanded-lamp");
      document.body.classList.add("expanded-lamp");
      this.nodes.html.style.width = "760px";
      document.body.style.width = "760px";
      this.updateAmbientUI();
      if (document.querySelector(".glt-close-text")) {
        document.querySelector(".glt-close-text").textContent =
          "Click screen to return to normal view";
      }
    });

    this.nodes.ambientFullScreenBtn.addEventListener("click", () => {
      const activeSlotWls = [];
      this.nodes.kitchenSlots.forEach((btn) => {
        if (btn.classList.contains("active")) {
          const parsedWl = parseInt(btn.textContent, 10);
          if (!isNaN(parsedWl)) activeSlotWls.push(parsedWl);
        }
      });

      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0] && tabs[0].id) {
          const url = tabs[0].url || "";
          if (
            url.startsWith("chrome://") ||
            url.startsWith("edge://") ||
            url.startsWith("about:") ||
            url.includes("chrome.google.com/webstore") ||
            url.includes("chromewebstore.google.com")
          ) {
            alert(
              "Cloudy Reader: Browser security policies do not allow extensions to run on internal browser pages or the Web Store. Please use Full Screen on any standard website!",
            );
            return;
          }
          chrome.tabs.sendMessage(
            tabs[0].id,
            {
              action: "launch-fullscreen-ambient",
              lamp: this.ambient.view,
              greenMode: this.ambient.greenMode,
              greenStep: this.ambient.greenStep,
              blueMode: this.ambient.blueMode,
              amberMode: this.ambient.amberMode,
              kitchenWl: this.state.kitchenWl,
              kitchenTemp: this.state.kitchenTemp,
              kitchenRhythm: this.state.kitchenRhythm,
              kitchenSlotWls: activeSlotWls,
              uiTheme: this.state.uiTheme,
            },
            () => {
              if (chrome.runtime.lastError) {
                alert(
                  "Cloudy Reader: Please refresh this tab (F5) once so Cloudy Reader can connect to it!",
                );
              } else {
                window.close();
              }
            },
          );
        }
      });
    });

    this.nodes.btnGreenCycle.addEventListener("click", () => {
      if (this.ambient.greenMode === "cycle")
        this.ambient.greenStep = (this.ambient.greenStep % 4) + 1;
      else {
        this.ambient.greenMode = "cycle";
        this.ambient.greenStep = 1;
      }
      this.updateAmbientUI();
    });
    this.nodes.btnGreenStatic.addEventListener("click", () => {
      if (this.ambient.greenMode === "static")
        this.ambient.greenStep = (this.ambient.greenStep % 9) + 1;
      else {
        this.ambient.greenMode = "static";
        this.ambient.greenStep = 1;
      }
      this.updateAmbientUI();
    });
    this.nodes.btnBlueCoffee.addEventListener("click", () => {
      this.ambient.blueMode = "coffee";
      this.updateAmbientUI();
    });
    this.nodes.btnBlueRezzed.addEventListener("click", () => {
      this.ambient.blueMode = "rezzed";
      this.updateAmbientUI();
    });
    this.nodes.btnBlueCycle.addEventListener("click", () => {
      this.ambient.blueMode = "cycle";
      this.updateAmbientUI();
    });
    this.nodes.btnAmberBreathe.addEventListener("click", () => {
      this.ambient.amberMode = "breathe";
      this.updateAmbientUI();
    });
    this.nodes.btnAmberStatic.addEventListener("click", () => {
      this.ambient.amberMode = "static";
      this.updateAmbientUI();
    });
    this.nodes.btnAmberBlend.addEventListener("click", () => {
      this.ambient.amberMode = "blend";
      this.updateAmbientUI();
    });

    this.nodes.ksWavelength.addEventListener("input", (e) => {
      this.state.kitchenWl = parseInt(e.target.value, 10);
      this.nodes.ksWlBadge.textContent = e.target.value;
      this.nodes.kReadoutWl.textContent = e.target.value + " nm";
      this.renderKitchenPopupBackdrop();
      this.lockDownSilo();
    });
    this.nodes.ksColorTemp.addEventListener("input", (e) => {
      this.state.kitchenTemp = parseInt(e.target.value, 10);
      this.nodes.ksTempBadge.textContent = e.target.value;
      this.nodes.kReadoutTemp.textContent = e.target.value + " K";
      this.renderKitchenPopupBackdrop();
      this.lockDownSilo();
    });
    this.nodes.ksRhythm.addEventListener("input", (e) => {
      this.state.kitchenRhythm = parseInt(e.target.value, 10);
      this.nodes.ksRhythmBadge.textContent = e.target.value;
      this.renderKitchenPopupBackdrop();
      this.lockDownSilo();
    });

    this.nodes.kitchenSlots.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const slotIdx = parseInt(e.target.getAttribute("data-slot"), 10);
        if (btn.classList.contains("empty")) {
          btn.classList.remove("empty");
          btn.classList.add("active");
          btn.textContent = this.state.kitchenWl + "nm";
          if (!this.state.kitchenActiveSlots.includes(slotIdx))
            this.state.kitchenActiveSlots.push(slotIdx);
        } else {
          btn.classList.remove("active");
          btn.classList.add("empty");
          btn.textContent = "+";
          this.state.kitchenActiveSlots = this.state.kitchenActiveSlots.filter(
            (s) => s !== slotIdx,
          );
        }
        this.renderKitchenPopupBackdrop();
        this.lockDownSilo();
      });
    });

    this.nodes.folderTabs.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        this.nodes.folderTabs.forEach((t) => t.classList.remove("active"));
        this.nodes.fontRosters.forEach((r) => {
          r.classList.remove("active");
          r.classList.add("hidden");
        });

        const targetTab = e.currentTarget;
        targetTab.classList.add("active");

        const category = targetTab.getAttribute("data-category");
        const targetRoster = document.getElementById("roster-" + category);
        if (targetRoster) {
          targetRoster.classList.remove("hidden");
          setTimeout(() => targetRoster.classList.add("active"), 10);
        }
      });
    });

    this.nodes.fontBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const prevIdx = this.state.curatedThemeIndex || 0;
        const selectedIdx = parseInt(
          e.currentTarget.getAttribute("data-font-idx"),
          10,
        );

        if (selectedIdx >= 21 && selectedIdx <= 24) {
          this.activateCustomOrAutoMatch(selectedIdx);
        } else {
          this.state.curatedThemeIndex = selectedIdx;
          this.highlightFontButtons(selectedIdx);
          if (this.nodes.amDeckLightCard && this.nodes.amDeckDarkCard) {
            this.nodes.amDeckLightCard.classList.remove("active-side");
            this.nodes.amDeckDarkCard.classList.remove("active-side");
          }
          if (prevIdx >= 21 || selectedIdx === 0) {
            this.state.fontSizeIndex = 0;
            if (this.nodes.fontModeCycleBtn) {
              this.nodes.fontModeCycleBtn.textContent = "aA";
              this.nodes.fontModeCycleBtn.classList.remove("active-mode");
            }
            this.applyUIThemeToDOM(this.state.previousUiTheme || "blue");
            this.updateTypoControlRows();
            if (this.nodes.shieldSlider) {
              this.nodes.shieldSlider.value = this.state.shieldIntensity || 0;
              this.nodes.intensityDisplay.textContent =
                (this.state.shieldIntensity || 0) + "%";
            }
            this.updateTintCycleUI(this.state.selectedTint || "off");
          }
          this.lockDownSilo();
        }
      });

      btn.addEventListener("mouseenter", (e) => {
        const hoverIdx = parseInt(
          e.currentTarget.getAttribute("data-font-idx"),
          10,
        );
        this.showFontLoreInHUD(hoverIdx);
      });

      btn.addEventListener("mouseleave", () => {
        this.restoreDefaultHUD();
      });
    });

    this.nodes.shieldSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value, 10);
      this.nodes.intensityDisplay.textContent = val + "%";
      const presetTarget = this.getActivePresetTarget();
      if (presetTarget) {
        presetTarget.tintIntensity = val;
        if (val > 0 && (!presetTarget.tint || presetTarget.tint === "off")) {
          presetTarget.tint = "amber";
          this.updateTintCycleUI("amber");
        }
        this.renderStaticSetVaultUI();
        this.renderAutoMatchVaultUI();
      } else {
        this.state.shieldIntensity = val;
        if (
          val > 0 &&
          (!this.state.selectedTint || this.state.selectedTint === "off")
        ) {
          this.state.selectedTint = "amber";
          this.updateTintCycleUI("amber");
        }
      }
      clearTimeout(this._tintSaveTimer);
      this._tintSaveTimer = setTimeout(() => {
        this.lockDownSilo();
      }, 90);
    });

    const cycleScreenTintMode = (direction) => {
      const presetTarget = this.getActivePresetTarget();
      const currentTint = presetTarget
        ? presetTarget.tint || "off"
        : this.state.selectedTint || "off";
      let currentIdx = TINT_MODES.indexOf(currentTint);
      if (currentIdx === -1) currentIdx = 0;
      const nextIdx =
        (currentIdx + direction + TINT_MODES.length) % TINT_MODES.length;
      const nextTint = TINT_MODES[nextIdx];

      this.updateTintCycleUI(nextTint);

      if (presetTarget) {
        presetTarget.tint = nextTint;
        if (nextTint !== "off" && !presetTarget.tintIntensity) {
          presetTarget.tintIntensity =
            parseInt(this.nodes.shieldSlider.value, 10) || 20;
        }
        const displayInt =
          nextTint === "off" ? 0 : presetTarget.tintIntensity || 0;
        if (this.nodes.shieldSlider) {
          this.nodes.shieldSlider.value = displayInt;
          this.nodes.intensityDisplay.textContent = displayInt + "%";
        }
        this.renderStaticSetVaultUI();
        this.renderAutoMatchVaultUI();
      } else {
        this.state.selectedTint = nextTint;
        if (nextTint !== "off" && !this.state.shieldIntensity) {
          this.state.shieldIntensity = 20;
        }
        const displayInt =
          nextTint === "off" ? 0 : this.state.shieldIntensity || 0;
        if (this.nodes.shieldSlider) {
          this.nodes.shieldSlider.value = displayInt;
          this.nodes.intensityDisplay.textContent = displayInt + "%";
        }
      }
      this.lockDownSilo();
    };

    if (this.nodes.tintCyclePrev) {
      this.nodes.tintCyclePrev.addEventListener("click", (e) => {
        e.stopPropagation();
        cycleScreenTintMode(-1);
      });
    }
    if (this.nodes.tintCycleNext) {
      this.nodes.tintCycleNext.addEventListener("click", (e) => {
        e.stopPropagation();
        cycleScreenTintMode(1);
      });
    }
    if (this.nodes.tintCyclePill) {
      this.nodes.tintCyclePill.addEventListener("click", (e) => {
        e.stopPropagation();
        cycleScreenTintMode(1);
      });
    }

    this.nodes.sensoryRows.forEach((row) => {
      row.addEventListener("click", (e) => {
        const tileId = row.getAttribute("data-tile-id");
        if (!tileId) return;
        if (tileId === "solfeggio-freq") {
          let currentState =
            parseInt(row.getAttribute("data-audio-state"), 10) || 0;
          let nextState = (currentState + 1) % 6;
          row.setAttribute("data-audio-state", nextState);
          this.updateHzReadout(nextState);
          this.state.enabledTiles = this.state.enabledTiles.filter(
            (id) => !id.startsWith("solfeggio-freq"),
          );
          if (nextState > 0)
            this.state.enabledTiles.push("solfeggio-freq-" + nextState);
        } else {
          const currentState = row.getAttribute("data-state");
          if (currentState === "disabled") {
            row.setAttribute("data-state", "enabled");
            if (!this.state.enabledTiles.includes(tileId))
              this.state.enabledTiles.push(tileId);
          } else {
            row.setAttribute("data-state", "disabled");
            this.state.enabledTiles = this.state.enabledTiles.filter(
              (id) => id !== tileId,
            );
          }
        }
        this.lockDownSilo();
        if (
          tileId === "dark-bg" &&
          (this.state.curatedThemeIndex === 23 ||
            this.state.curatedThemeIndex === 24)
        ) {
          const amNum = this.state.curatedThemeIndex - 22;
          setTimeout(() => {
            this.syncAutoMatchReadoutWithActiveTab(
              this.state["autoMatch" + amNum],
            );
          }, 80);
        }
      });
    });

    if (this.nodes.fontDropdowns && this.nodes.fontDropdowns.length > 0) {
      this.nodes.fontDropdowns.forEach((drop, idx) => {
        const currentValue =
          (this.state.sizeMatrix && this.state.sizeMatrix[idx]) || drop.value;
        drop.innerHTML = "";
        for (let i = 8; i <= 30; i++) {
          const opt = document.createElement("option");
          opt.value = i;
          opt.textContent = String(i);
          if (i == currentValue) opt.selected = true;
          drop.appendChild(opt);
        }

        drop.addEventListener("change", (e) => {
          if (!this.state.sizeMatrix) this.state.sizeMatrix = [14, 17, 22];
          this.state.sizeMatrix[idx] = parseInt(e.target.value, 10);
          const labels = this.getSizeLabels();
          if (this.state.fontSizeIndex > 0 && this.nodes.fontModeCycleBtn) {
            this.nodes.fontModeCycleBtn.textContent =
              labels[this.state.fontSizeIndex];
          }
          this.lockDownSilo();
        });
      });

      this.nodes.resetFontSizesBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.state.sizeMatrix = [14, 17, 22];
        this.nodes.fontDropdowns[0].value = "14";
        this.nodes.fontDropdowns[1].value = "17";
        this.nodes.fontDropdowns[2].value = "22";
        const labels = this.getSizeLabels();
        if (this.state.fontSizeIndex > 0 && this.nodes.fontModeCycleBtn) {
          this.nodes.fontModeCycleBtn.textContent =
            labels[this.state.fontSizeIndex];
        }
        this.lockDownSilo();
        this.flashHUDAlert(
          '<span class="hud-header">INFO: <span class="hud-font-name">Size Matrix Reset</span></span><span class="hud-lore">Base sizes restored to 14, 17, and 22.</span>',
        );
      });
    }
  },

  lockDownSilo() {
    if (typeof chrome !== "undefined" && chrome.storage) {
      if (chrome.tabs) {
        chrome.tabs.query(
          { active: true, currentWindow: true },
          (activeTabs) => {
            if (activeTabs && activeTabs[0] && activeTabs[0].id) {
              chrome.tabs.sendMessage(
                activeTabs[0].id,
                { action: "applyState", state: this.state },
                () => {
                  void chrome.runtime.lastError;
                },
              );
            }
          },
        );
      }
      chrome.storage.local.set(
        { CloudyReader_ActiveManifest: this.state },
        () => {
          if (chrome.tabs) {
            chrome.tabs.query({}, (tabs) => {
              tabs.forEach((tab) => {
                if (tab && tab.id && !tab.active) {
                  chrome.tabs.sendMessage(
                    tab.id,
                    { action: "applyState", state: this.state },
                    () => {
                      void chrome.runtime.lastError;
                    },
                  );
                }
              });
            });
          }
        },
      );
    }
  },

  hydrateSilo() {
    if (typeof chrome !== "undefined" && chrome.storage) {
      chrome.storage.local.get(["CloudyReader_ActiveManifest"], (result) => {
        this.closeAllAccordions();

        if (!result.CloudyReader_ActiveManifest) {
          this.applyUIThemeToDOM("blue");
          this.updateTintCycleUI("off");
          this.renderStaticSetVaultUI();
          this.renderAutoMatchVaultUI();
          this.updateDeckCustomButtons();
          this.updateTypoControlRows();
          this.renderJournalUI();
          this.restoreDefaultHUD();
          this.updateAmbientUI();
          return;
        }

        const saved = result.CloudyReader_ActiveManifest;
        this.state = Object.assign(this.state, saved);

        if (!saved.rosterVersion || saved.rosterVersion < 13) {
          this.state.rosterVersion = 16;
          this.state.uiTheme = "blue";
          this.state.previousUiTheme = "blue";
          this.state.selectedTint = "off";
          this.state.shieldIntensity = 0;
          this.state.static1 = JSON.parse(
            JSON.stringify(DEFAULT_STATIC_SETS.static1),
          );
          this.state.static2 = JSON.parse(
            JSON.stringify(DEFAULT_STATIC_SETS.static2),
          );
          this.state.autoMatch1 = JSON.parse(
            JSON.stringify(DEFAULT_AUTOMATCH_SETS.autoMatch1),
          );
          this.state.autoMatch2 = JSON.parse(
            JSON.stringify(DEFAULT_AUTOMATCH_SETS.autoMatch2),
          );
          chrome.storage.local.set({ CloudyReader_ActiveManifest: this.state });
        }

        this.state.previousUiTheme = this.normalizeThemeId(
          this.state.previousUiTheme || this.state.uiTheme || "blue",
        );

        this.state.notesInHud = !!this.state.notesInHud;
        this.renderJournalUI();
        this.restoreDefaultHUD();

        if (this.nodes.ksWavelength && this.state.kitchenWl) {
          this.nodes.ksWavelength.value = String(this.state.kitchenWl);
          this.nodes.ksWlBadge.textContent = String(this.state.kitchenWl);
          this.nodes.kReadoutWl.textContent = this.state.kitchenWl + " nm";
        }
        if (this.nodes.ksColorTemp && this.state.kitchenTemp) {
          this.nodes.ksColorTemp.value = String(this.state.kitchenTemp);
          this.nodes.ksTempBadge.textContent = String(this.state.kitchenTemp);
          this.nodes.kReadoutTemp.textContent = this.state.kitchenTemp + " K";
        }
        if (this.nodes.ksRhythm && this.state.kitchenRhythm) {
          this.nodes.ksRhythm.value = String(this.state.kitchenRhythm);
          this.nodes.ksRhythmBadge.textContent = String(
            this.state.kitchenRhythm,
          );
        }

        this.updateAmbientUI();

        this.state.sizeMatrix = this.state.sizeMatrix || [14, 17, 22];
        if (this.nodes.fontDropdowns && this.nodes.fontDropdowns.length === 3) {
          this.nodes.fontDropdowns[0].value = String(this.state.sizeMatrix[0]);
          this.nodes.fontDropdowns[1].value = String(this.state.sizeMatrix[1]);
          this.nodes.fontDropdowns[2].value = String(this.state.sizeMatrix[2]);
        }

        this.state.fontSizeIndex = this.state.fontSizeIndex || 0;
        const sizeLabels = this.getSizeLabels();
        if (this.nodes.fontModeCycleBtn) {
          this.nodes.fontModeCycleBtn.textContent =
            sizeLabels[this.state.fontSizeIndex] || "aA";
          this.nodes.fontModeCycleBtn.classList.toggle(
            "active-mode",
            this.state.fontSizeIndex !== 0,
          );
        }

        this.state.adaptiveContrast = this.state.adaptiveContrast || false;
        this.state.kineticFocus = this.state.kineticFocus || false;
        this.updateTypoControlRows();

        const initTint = this.state.selectedTint || "off";
        const initIntensity =
          initTint === "off" ? 0 : this.state.shieldIntensity || 0;
        this.nodes.shieldSlider.value = initIntensity;
        this.nodes.intensityDisplay.textContent = initIntensity + "%";
        this.updateTintCycleUI(initTint);

        let loadedIndex = this.state.curatedThemeIndex || 0;
        if (loadedIndex > 24) loadedIndex = 23;
        this.state.curatedThemeIndex = loadedIndex;

        if (loadedIndex === 21 || loadedIndex === 22) {
          const stData = this.state["static" + (loadedIndex - 20)];
          if (stData) {
            this.syncMainDeckIndicatorsFromLoadout(stData, stData.theme || 0);
          }
        } else if (loadedIndex === 23 || loadedIndex === 24) {
          const amNum = loadedIndex - 22;
          this.state.activeDeckAutoMatch = amNum;
          const amData = this.state["autoMatch" + amNum];
          if (amData) {
            this.syncAutoMatchReadoutWithActiveTab(amData);
          }
        } else {
          this.state.uiTheme = this.normalizeThemeId(this.state.uiTheme);
          this.applyUIThemeToDOM(this.state.uiTheme);
        }

        this.renderStaticSetVaultUI();
        this.renderAutoMatchVaultUI();
        this.updateDeckCustomButtons();

        if (loadedIndex > 0) {
          let targetCategory = null;
          if (loadedIndex >= 21 && loadedIndex <= 24) {
            targetCategory = "custom";
          } else {
            const activeBtn = document.querySelector(
              '.font-btn[data-font-idx="' + loadedIndex + '"]',
            );
            if (activeBtn) {
              const parentRoster = activeBtn.closest(".font-roster");
              if (parentRoster)
                targetCategory = parentRoster.id.replace("roster-", "");
            }
          }
          if (targetCategory) {
            this.nodes.folderTabs.forEach((t) => t.classList.remove("active"));
            this.nodes.fontRosters.forEach((r) => {
              r.classList.remove("active");
              r.classList.add("hidden");
            });
            const targetTab = document.querySelector(
              '.folder-tab[data-category="' + targetCategory + '"]',
            );
            const targetRoster = document.getElementById(
              "roster-" + targetCategory,
            );
            if (targetTab) targetTab.classList.add("active");
            if (targetRoster) {
              targetRoster.classList.remove("hidden");
              targetRoster.classList.add("active");
            }
          }
        }

        this.nodes.sensoryRows.forEach((row) => {
          
          
          const id = row.getAttribute("data-tile-id");
          if (id === "solfeggio-freq") {
            const activeAudioState = this.state.enabledTiles.find((tile) =>
              tile.startsWith("solfeggio-freq-"),
            );
            if (activeAudioState) {
              const mode = parseInt(activeAudioState.split("-")[2], 10);
              row.setAttribute("data-audio-state", mode);
              this.updateHzReadout(mode);
            } else {
              row.setAttribute("data-audio-state", "0");
              this.updateHzReadout(0);
            }
          } else {
            row.setAttribute(
              "data-state",
              this.state.enabledTiles.includes(id) ? "enabled" : "disabled",
            );
          }
        });
      });
    }
  },
};

document.addEventListener("DOMContentLoaded", () => {
  CloudyEngine.init();
});
