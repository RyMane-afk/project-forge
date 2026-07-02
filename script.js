const products = [
  { label: "Weather app", stack: ["frontend", "fullstack", "aiapi"], rules: ["Show live weather for at least five places.", "Let users compare two places side by side.", "Include a clear empty state for failed searches."] },
  { label: "Habit tracker", stack: ["frontend", "fullstack"], rules: ["Track at least three habits.", "Show streaks without shaming missed days.", "Include a compact weekly view."] },
  { label: "Recipe finder", stack: ["frontend", "fullstack", "aiapi"], rules: ["Filter recipes by ingredients.", "Save a short shopping list.", "Handle missing ingredient data gracefully."] },
  { label: "Budget dashboard", stack: ["frontend", "fullstack", "data"], rules: ["Show spending by category.", "Include a monthly goal.", "Make one chart readable on mobile."] },
  { label: "Flashcard studio", stack: ["frontend", "fullstack", "aiapi"], rules: ["Create, review, and archive cards.", "Mix easy and hard cards during review.", "Include keyboard-friendly navigation."] },
  { label: "Playlist builder", stack: ["frontend", "aiapi"], rules: ["Generate a themed playlist outline.", "Group tracks by mood or energy.", "Let users replace one suggestion."] },
  { label: "Travel planner", stack: ["frontend", "fullstack", "aiapi"], rules: ["Build a day-by-day itinerary.", "Show travel time assumptions.", "Include one budget-aware option."] },
  { label: "Mini CRM", stack: ["frontend", "fullstack"], rules: ["Track contacts and notes.", "Highlight stale follow-ups.", "Support quick search."] },
  { label: "Local events board", stack: ["frontend", "fullstack"], rules: ["List upcoming events.", "Filter by date and type.", "Include a submission preview state."] },
  { label: "Portfolio generator", stack: ["frontend", "aiapi"], rules: ["Turn project notes into cards.", "Create one concise case study.", "Support a public share view."] },
  { label: "Issue tracker", stack: ["frontend", "fullstack"], rules: ["Create and sort issues.", "Support status changes.", "Show a useful compact list view."] },
  { label: "Map explorer", stack: ["frontend", "fullstack", "data"], rules: ["Display location pins.", "Filter by one data field.", "Include a non-map list fallback."] },
  { label: "Trivia game", stack: ["frontend", "game", "fullstack"], rules: ["Track score across rounds.", "Give feedback after every answer.", "Include a timed mode."] },
  { label: "Data story", stack: ["frontend", "data"], rules: ["Import or use a small dataset.", "Surface one surprising insight.", "Pair every chart with a plain-language caption."] },
  { label: "AI writing coach", stack: ["aiapi", "fullstack"], rules: ["Analyze a short writing sample.", "Return specific suggestions.", "Let users accept or reject edits."] },
  { label: "Tiny arcade game", stack: ["game", "frontend"], rules: ["Include a start, play, and game-over state.", "Make collision or scoring feel consistent.", "Track a local high score."] }
];

const twists = [
  { label: "Pokemon city avatars", weird: true, phrase: "where every city is represented by a Pokemon" },
  { label: "Retro terminal UI", weird: false, phrase: "that feels like a friendly command-line machine" },
  { label: "Board game logic", weird: true, phrase: "where every action behaves like a board game turn" },
  { label: "Museum labels", weird: false, phrase: "presented like a curated museum exhibit" },
  { label: "Space mission control", weird: true, phrase: "controlled from a tiny space mission console" },
  { label: "Kitchen timer energy", weird: true, phrase: "where every task cooks, simmers, or burns" },
  { label: "Newspaper layout", weird: false, phrase: "designed like the front page of a local newspaper" },
  { label: "Trading card system", weird: true, phrase: "where every item has stats like a trading card" },
  { label: "Garden growth metaphor", weird: false, phrase: "where progress grows like a garden" },
  { label: "Detective case file", weird: true, phrase: "organized like a detective case board" },
  { label: "Music mixer controls", weird: true, phrase: "where filters behave like audio mixer sliders" },
  { label: "Calm cockpit", weird: false, phrase: "with a calm cockpit-style dashboard" },
  { label: "Tiny RPG quests", weird: true, phrase: "where tasks become tiny RPG quests" },
  { label: "Blueprint mode", weird: false, phrase: "shown as a precise blueprint system" },
  { label: "Auction house flow", weird: true, phrase: "where users bid, rank, or trade options" },
  { label: "Library archive", weird: false, phrase: "organized like a searchable library archive" }
];

const constraints = [
  { label: "Public API only", stack: ["frontend", "aiapi"], text: "Use public APIs only. No private keys in the browser." },
  { label: "No backend", stack: ["frontend", "game"], text: "Make it work with static files and browser storage only." },
  { label: "Offline first", stack: ["frontend", "fullstack"], text: "Keep the main flow usable without a network connection after first load." },
  { label: "Keyboard first", stack: ["frontend"], text: "Every primary action must work from the keyboard." },
  { label: "One screen", stack: ["frontend", "game"], text: "Keep the main experience on one screen without page navigation." },
  { label: "Accessible charts", stack: ["data", "frontend"], text: "Any chart must include readable labels and a text summary." },
  { label: "Real database", stack: ["fullstack"], text: "Store user-created data in a real database with stable ids." },
  { label: "AI assist", stack: ["aiapi", "fullstack"], text: "Use AI for one helpful step, but keep the user in control." },
  { label: "Tiny payload", stack: ["frontend"], text: "Keep the initial page lightweight and fast on mobile." },
  { label: "Daily reset", stack: ["fullstack", "game"], text: "Design the main challenge around a daily reset." },
  { label: "Data import", stack: ["data", "fullstack"], text: "Let users import a small CSV or JSON file." },
  { label: "Share card", stack: ["frontend", "fullstack"], text: "Generate a clean shareable summary card." }
];

const bonuses = [
  "Add a delightful loading state that matches the theme.",
  "Create a second layout for mobile that does more than stack boxes.",
  "Add one tiny animation that communicates state, not decoration.",
  "Build a sample dataset so the app feels alive on first load.",
  "Include an undo path for the riskiest user action.",
  "Add a print or export view that someone might actually use.",
  "Make one part of the interface customizable without breaking the design.",
  "Add a comparison mode for two items, days, players, or choices."
];

const scopeLabels = {
  1: "1 hour sketch",
  2: "Half-day sprint",
  3: "Weekend build",
  4: "Portfolio piece",
  5: "Capstone quest"
};

const difficultyLabels = {
  warmup: "Warm-up",
  standard: "Standard",
  boss: "Boss Fight"
};

const state = {
  current: null,
  history: [],
  saved: readSaved()
};

const els = {
  code: document.querySelector("#challenge-code"),
  difficulty: document.querySelector("#challenge-difficulty"),
  duration: document.querySelector("#challenge-duration"),
  title: document.querySelector("#challenge-title"),
  product: document.querySelector("#ingredient-product"),
  twist: document.querySelector("#ingredient-twist"),
  constraint: document.querySelector("#ingredient-constraint"),
  rules: document.querySelector("#rule-list"),
  bonus: document.querySelector("#bonus-text"),
  forgeButton: document.querySelector("#forge-button"),
  copyButton: document.querySelector("#copy-button"),
  saveButton: document.querySelector("#save-button"),
  exportButton: document.querySelector("#export-button"),
  stack: document.querySelector("#stack-select"),
  durationRange: document.querySelector("#duration-range"),
  durationLabel: document.querySelector("#duration-label"),
  seed: document.querySelector("#seed-input"),
  weirdness: document.querySelector("#weirdness-toggle"),
  lockProduct: document.querySelector("#lock-product"),
  lockTwist: document.querySelector("#lock-twist"),
  lockConstraint: document.querySelector("#lock-constraint"),
  historyTab: document.querySelector("#history-tab"),
  savedTab: document.querySelector("#saved-tab"),
  historyList: document.querySelector("#history-list"),
  savedList: document.querySelector("#saved-list"),
  toast: document.querySelector("#toast")
};

function hashText(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createRng(seed) {
  let value = seed || 123456789;
  return function next() {
    value += 0x6d2b79f5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick(items, rng) {
  return items[Math.floor(rng() * items.length)];
}

function filterByStack(items, stack) {
  if (stack === "any") {
    return items;
  }
  const matches = items.filter((item) => item.stack.includes(stack));
  return matches.length ? matches : items;
}

function makeChallenge(options = {}) {
  const difficulty = document.querySelector("input[name='difficulty']:checked").value;
  const stack = els.stack.value;
  const scope = Number(els.durationRange.value);
  const seedText = `${els.seed.value.trim().toLowerCase()}-${Date.now()}-${Math.random()}`;
  const rng = createRng(hashText(seedText));

  const productPool = filterByStack(products, stack);
  const twistPool = els.weirdness.checked ? twists : twists.filter((twist) => !twist.weird);
  const constraintPool = filterByStack(constraints, stack);

  const product = options.example ? products[0] : els.lockProduct.checked && state.current ? state.current.product : pick(productPool, rng);
  const twist = options.example ? twists[0] : els.lockTwist.checked && state.current ? state.current.twist : pick(twistPool, rng);
  const constraint = options.example ? constraints[0] : els.lockConstraint.checked && state.current ? state.current.constraint : pick(constraintPool, rng);

  const bonus = pick(bonuses, rng);
  const rules = buildRules(product, constraint, difficulty, scope);
  const challenge = {
    id: `FORGE-${String(Math.floor(rng() * 999)).padStart(3, "0")}`,
    createdAt: new Date().toISOString(),
    title: `Build a ${product.label.toLowerCase()} ${twist.phrase}.`,
    product,
    twist,
    constraint,
    difficulty,
    stack,
    scope,
    rules,
    bonus
  };

  state.current = challenge;
  state.history = [challenge, ...state.history.filter((item) => item.title !== challenge.title)].slice(0, 8);
  renderChallenge(challenge);
  renderLibrary();
}

function buildRules(product, constraint, difficulty, scope) {
  const rules = [...product.rules, constraint.text];

  if (difficulty === "warmup") {
    rules.push("Cut anything that blocks a working prototype.");
  }

  if (difficulty === "boss") {
    rules.push("Add tests or validation for the most important user flow.");
    rules.push("Include one polished edge case that a real user would notice.");
  }

  if (scope >= 4) {
    rules.push("Create enough sample content to make the first visit feel complete.");
  }

  return rules.slice(0, difficulty === "boss" ? 5 : 4);
}

function renderChallenge(challenge) {
  els.code.textContent = challenge.id;
  els.difficulty.textContent = difficultyLabels[challenge.difficulty];
  els.duration.textContent = scopeLabels[challenge.scope];
  els.title.textContent = challenge.title;
  els.product.textContent = challenge.product.label;
  els.twist.textContent = challenge.twist.label;
  els.constraint.textContent = challenge.constraint.label;
  els.rules.innerHTML = "";

  challenge.rules.forEach((rule) => {
    const item = document.createElement("li");
    item.textContent = rule;
    els.rules.append(item);
  });

  els.bonus.textContent = challenge.bonus;
}

function formatChallenge(challenge) {
  return [
    `${challenge.id}: ${challenge.title}`,
    "",
    `Difficulty: ${difficultyLabels[challenge.difficulty]}`,
    `Scope: ${scopeLabels[challenge.scope]}`,
    `Product: ${challenge.product.label}`,
    `Twist: ${challenge.twist.label}`,
    `Constraint: ${challenge.constraint.label}`,
    "",
    "Core Rules:",
    ...challenge.rules.map((rule) => `- ${rule}`),
    "",
    `Bonus Forge: ${challenge.bonus}`
  ].join("\n");
}

async function copyChallenge() {
  if (!state.current) {
    return;
  }

  const text = formatChallenge(state.current);
  try {
    await navigator.clipboard.writeText(text);
    showToast("Copied to clipboard.");
  } catch {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.append(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    showToast("Copied to clipboard.");
  }
}

function saveChallenge() {
  if (!state.current) {
    return;
  }

  state.saved = [state.current, ...state.saved.filter((item) => item.title !== state.current.title)].slice(0, 20);
  localStorage.setItem("projectForgeSaved", JSON.stringify(state.saved));
  renderLibrary();
  showToast("Saved.");
}

function readSaved() {
  try {
    return JSON.parse(localStorage.getItem("projectForgeSaved")) || [];
  } catch {
    return [];
  }
}

function exportChallenge() {
  if (!state.current) {
    return;
  }

  const data = JSON.stringify(state.current, null, 2);
  const blob = new Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${state.current.id.toLowerCase()}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("JSON exported.");
}

function renderLibrary() {
  renderList(els.historyList, state.history, "No history yet.");
  renderList(els.savedList, state.saved, "No saved challenges yet.");
}

function renderList(container, items, emptyText) {
  container.innerHTML = "";

  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = emptyText;
    container.append(empty);
    return;
  }

  items.forEach((challenge) => {
    const button = document.createElement("button");
    button.className = "library-item";
    button.type = "button";
    button.innerHTML = `<strong></strong><span></span>`;
    button.querySelector("strong").textContent = challenge.title;
    button.querySelector("span").textContent = `${difficultyLabels[challenge.difficulty]} - ${scopeLabels[challenge.scope]}`;
    button.addEventListener("click", () => {
      state.current = challenge;
      renderChallenge(challenge);
      showToast("Loaded.");
    });
    container.append(button);
  });
}

function switchTab(tab) {
  const historyActive = tab === "history";
  els.historyTab.classList.toggle("active", historyActive);
  els.savedTab.classList.toggle("active", !historyActive);
  els.historyTab.setAttribute("aria-selected", String(historyActive));
  els.savedTab.setAttribute("aria-selected", String(!historyActive));
  els.historyList.classList.toggle("hidden", !historyActive);
  els.savedList.classList.toggle("hidden", historyActive);
}

function showToast(message) {
  els.toast.textContent = message;
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    els.toast.textContent = "";
  }, 1800);
}

function syncDurationLabel() {
  els.durationLabel.textContent = scopeLabels[els.durationRange.value];
}

els.forgeButton.addEventListener("click", makeChallenge);
els.copyButton.addEventListener("click", copyChallenge);
els.saveButton.addEventListener("click", saveChallenge);
els.exportButton.addEventListener("click", exportChallenge);
els.historyTab.addEventListener("click", () => switchTab("history"));
els.savedTab.addEventListener("click", () => switchTab("saved"));
els.durationRange.addEventListener("input", syncDurationLabel);
els.stack.addEventListener("change", makeChallenge);
els.weirdness.addEventListener("change", makeChallenge);
document.querySelectorAll("input[name='difficulty']").forEach((input) => {
  input.addEventListener("change", makeChallenge);
});

syncDurationLabel();
makeChallenge({ example: true });
