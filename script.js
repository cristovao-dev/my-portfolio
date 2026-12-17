// A curated selection of projects from github.com/cristovao-dev.
// Private repositories are shown as previews without source links.
// `repo` is kept for reference only; visitors see `name`.
const projects = [
  {
    name: "Shattered Accord",
    repo: "web-strategy-game-worldatwar",
    description: "A solo, turn-based grand strategy game for the browser: steer a nation through economy, diplomacy and war.",
    language: "TypeScript",
    platform: "Browser",
    category: "game",
    play: "https://shattered-accord.cristovao-dev.com/"
  },
  {
    name: "Undead Frontier",
    repo: "web-td-undead-frontier",
    description: "A pixel-art tower defense game with a defense campaign and a raid mode where you lead the undead.",
    language: "TypeScript",
    platform: "Browser",
    category: "game",
    play: "https://undead-frontier.cristovao-dev.com/"
  },
  {
    name: "Cozy Pixel Farm",
    repo: "web-farm-game-multiplayer",
    description: "A cozy pixel-art farming game: grow crops, raise animals, fish and build your home, alone or with friends.",
    language: "JavaScript",
    platform: "Browser · co-op",
    category: "game"
  },
  {
    name: "Thornhaven",
    repo: "godot-thornhaven",
    description: "A medieval village survival game made with Godot: build, assign professions and keep everyone fed and warm through four seasons.",
    language: "GDScript",
    platform: "Windows",
    category: "game"
  },
  {
    name: "Cozy Workshop",
    repo: "web-incrimental-game",
    description: "An incremental factory game: lay conveyor lines, modernize machines and grow through six eras to solar-powered automation.",
    language: "TypeScript",
    platform: "Browser",
    category: "game"
  },
  {
    name: "Web FPS Game",
    repo: "web-fpsgame",
    description: "A low-poly first-person arena shooter with wave survival and private co-op for up to four players.",
    language: "JavaScript",
    platform: "Browser · co-op",
    category: "game"
  },
  {
    name: "Transportes do Porto",
    repo: "Metro-STCP-Tracker",
    description: "A personal transit app for Porto that brings STCP, Metro do Porto, UNIR and CP together: stops, timetables, live arrivals and service notices.",
    language: "Kotlin",
    platform: "Android",
    category: "app"
  },
  {
    name: "Finance Control",
    repo: "my-finance-app",
    description: "A local-first personal finance app. Data stays on the device: no accounts, cloud or bank connections.",
    language: "Kotlin",
    platform: "Android · iOS · desktop · web",
    category: "app"
  },
  {
    name: "Diário de Bordo",
    repo: "diario-de-bordo",
    description: "A private daily health diary, with medication and supplement tracking and a home-screen widget.",
    language: "Kotlin",
    platform: "Android",
    category: "app"
  },
  {
    name: "Daily Expense Manager",
    repo: "daily-expense-manager",
    description: "Track daily spending by category, with monthly budgets, charts, CSV export and PDF monthly reports. Works offline.",
    language: "TypeScript",
    platform: "Web · Android planned",
    category: "app"
  },
  {
    name: "ComicBook App",
    repo: "web-comicbook-app",
    description: "A comic library and reader, being rebuilt from a React web app into a Kotlin Multiplatform app.",
    language: "Kotlin",
    platform: "Web · going multiplatform",
    category: "app"
  },
  {
    name: "Project Planner",
    repo: "kanban-game-planner",
    description: "A local Kanban board to plan, release and playtest my games, with GitHub sync and release notes.",
    language: "JavaScript",
    platform: "Local web app",
    category: "app"
  },
  {
    name: "Voice Notes",
    repo: "web-notes-app-enhanced",
    description: "A local-first note-taking app that records or imports voice notes and turns them into text.",
    language: "JavaScript",
    platform: "Browser",
    category: "app"
  },
  {
    name: "Local AI Transcriptor",
    repo: "local-ai-transcriptor",
    description: "A speech-to-text service that runs entirely on my own computer, built on faster-whisper.",
    language: "Python",
    platform: "Local service",
    category: "app"
  },
  {
    name: "AI Chat Hub",
    repo: "py-ai-chat-hub",
    description: "A chat app for talking with AI models over an API, with desktop and web versions.",
    language: "Python",
    platform: "Desktop · web",
    category: "app"
  },
  {
    name: "Playground Hub",
    repo: "playground-hub",
    description: "A sandbox for small apps and experiments with AI models running on my own computer.",
    language: "Python",
    platform: "Desktop",
    category: "app"
  },
  {
    name: "This portfolio",
    repo: "my-portfolio",
    description: "The source of this website: hand-written HTML, CSS and JavaScript, with no build step.",
    language: "HTML · CSS · JS",
    platform: "Web",
    category: "app",
    source: "https://github.com/cristovao-dev/my-portfolio"
  }
];

const repoGrid = document.querySelector("#repo-grid");
const repoStatus = document.querySelector("#repo-status");
const filterButtons = [...document.querySelectorAll(".filter-button")];

document.querySelector("#year").textContent = new Date().getFullYear();

function matchesFilter(project, filter) {
  return filter === "all" || project.category === filter;
}

function iconLink(href, text, label) {
  const link = document.createElement("a");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", label);
  link.textContent = text;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", "assets/icons.svg#arrow-up-right");
  svg.append(use);
  link.append(svg);
  return link;
}

// Each project is a stop on the line: games on the coral line, apps on the mint line.
function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = `repo-card ${project.category}`;

  const heading = document.createElement("h3");
  heading.textContent = project.name;
  card.append(heading);

  if (project.play) {
    const link = iconLink(project.play, "Play", `Play ${project.name}, early build (opens in a new tab)`);
    link.className = "chip";
    card.append(link);
  } else if (project.source) {
    const link = iconLink(project.source, "Source", `${project.name} source on GitHub (opens in a new tab)`);
    link.className = "chip";
    card.append(link);
  }

  const description = document.createElement("p");
  description.textContent = project.description;

  const meta = document.createElement("span");
  meta.className = "meta";
  meta.textContent = `${project.language} · ${project.platform}${project.play ? " · Early build" : ""}`;

  card.append(description, meta);
  return card;
}

// Counts shown in the street scene and the line strip come from the data.
function showCounts() {
  const games = projects.filter((project) => project.category === "game");
  const apps = projects.filter((project) => project.category === "app");
  const playable = games.filter((project) => project.play).length;
  const labels = {
    game: { short: `Games · ${games.length}`, long: `Games: ${games.length}, ${playable} playable` },
    app: { short: `Apps · ${apps.length}`, long: `Apps and tools: ${apps.length}` }
  };
  Object.entries(labels).forEach(([key, label]) => {
    const sceneLink = document.querySelector(`[data-scene="${key}"]`);
    const sceneText = document.querySelector(`[data-scene-label="${key}"]`);
    if (sceneLink) sceneLink.setAttribute("aria-label", label.long);
    if (sceneText) sceneText.textContent = label.short;
  });
  const gameSummary = document.querySelector('[data-count="game-summary"]');
  const appSummary = document.querySelector('[data-count="app-summary"]');
  if (gameSummary) gameSummary.textContent = `${playable} playable, ${games.length} in all`;
  if (appSummary) appSummary.textContent = `${apps.length} projects`;
}

function renderProjects(filter = "all", animate = false) {
  const visible = projects.filter((project) => matchesFilter(project, filter));
  const cards = visible.map(createProjectCard);
  if (animate) {
    // Rows pull in one after another; the whole list arrives within about 0.3s.
    cards.forEach((card, index) => {
      card.classList.add("arriving");
      card.style.setProperty("--delay", `${Math.min(index * 0.025, 0.3)}s`);
      card.addEventListener("animationend", () => card.classList.remove("arriving"), { once: true });
    });
  }
  repoGrid.replaceChildren(...cards);
  repoStatus.textContent = `Showing ${visible.length} project${visible.length === 1 ? "" : "s"}.`;
}

filterButtons.forEach((button) => {
  const count = projects.filter((project) => matchesFilter(project, button.dataset.filter)).length;
  const countLabel = document.createElement("span");
  countLabel.textContent = count;
  button.append(" ", countLabel);

  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderProjects(button.dataset.filter, true);
  });
});

// The header tightens once the page scrolls, and the nav marks the section
// in view as the current stop.
const header = document.querySelector(".site-header");
const navLinks = [...document.querySelectorAll(".top-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 24);
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

if ("IntersectionObserver" in window) {
  const visibleSections = new Map();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => visibleSections.set(entry.target, entry.isIntersecting));
    const current = sections.find((section) => visibleSections.get(section));
    navLinks.forEach((link) => {
      const active = current && link.getAttribute("href") === `#${current.id}`;
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach((section) => observer.observe(section));
}

showCounts();
renderProjects();
