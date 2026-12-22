const select = selector => document.querySelector(selector);
const toggle = select("#theme");
function displayTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === "dark";
  toggle.setAttribute("aria-pressed", String(dark));
  toggle.textContent = dark ? "☀ Light" : "☾ Dark";
  toggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
}
displayTheme(document.documentElement.dataset.theme);
toggle.addEventListener("click", () => {
  themePreference = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  displayTheme(themePreference);
  try { localStorage.setItem("portfolio-theme", themePreference); } catch {}
});
systemTheme.addEventListener("change", event => {
  if (!themePreference) displayTheme(event.matches ? "dark" : "light");
});

function add(parent, tag, text, href) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (href) {
    element.href = href;
    if (!href.startsWith("#")) {
      element.target = "_blank";
      element.rel = "noopener noreferrer";
    }
  }
  parent.append(element);
  return element;
}

document.title = profile.name + " — " + profile.role;
select("#role").textContent = profile.role;
select("h1").textContent = profile.name;
select("#intro").textContent = profile.intro;
select("#availability").textContent = profile.availability;
const sections = profile.sections.filter(section => section.rows.length);
const contacts = sections.find(section => section.id === "contact")?.rows ?? [];
for (const [label, , , url] of contacts) {
  if (!url?.startsWith("https://")) continue;
  const link = add(select(".profiles"), "a", label, url);
  add(link, "span", " ↗").setAttribute("aria-hidden", "true");
}
const button = select(".button");
if (sections.length) {
  button.href = "#" + sections[0].id;
  button.textContent = "Explore " + (sections[0].nav || sections[0].title).toLowerCase() + " ↓";
} else button.remove();

sections.forEach(({ id, title, nav, rows }, index) => {
  add(select("nav"), "a", nav || title, "#" + id);
  const section = add(select("main"), "section", "");
  section.id = id;
  const heading = add(section, "h2", "");
  add(heading, "small", String(index + 1).padStart(2, "0"));
  heading.append(title);
  for (const [label, name, detail, url] of rows) {
    const row = add(section, url ? "a" : "div", "", url);
    row.className = "row" + (id === "work" ? " experience-row" : "");
    const labelElement = add(row, "span", label);
    const experience = id === "work" && detail ? detail.split(" — ") : [];
    if (experience.length > 1) {
      labelElement.textContent = "";
      const company = experience.shift();
      const companyLine = add(labelElement, "strong", "");
      companyLine.className = "company";
      if (company.startsWith("Amazon")) {
        const logo = document.createElement("img");
        logo.className = "company-logo";
        logo.src = "https://cdn.simpleicons.org/amazon/FF9900";
        logo.alt = "Amazon logo";
        companyLine.append(logo);
      }
      const [companyName, ...location] = company.split(" · ");
      add(companyLine, "span", companyName);
      if (location.length) add(companyLine, "small", " · " + location.join(" · "));
      add(labelElement, "span", "◷ " + label).className = "tenure";
    }
    const content = add(row, "div", "");
    add(content, "h3", name);
    if (detail) {
      if (experience.length > 1) {
        add(content, "p", experience.join(" — "));
      } else add(content, "p", detail);
    }
    if (url) add(row, "b", "↗");
  }
});

// Native fragment links handle clicks, deep links and browser history.
const header = select("header");
const links = document.querySelectorAll("nav a");
const panels = [...document.querySelectorAll("main section")];

function highlightSection() {
  const edge = header.getBoundingClientRect().bottom + 2;
  const active = panels.findLast(panel => panel.getBoundingClientRect().top <= edge);
  links.forEach(link => {
    if (link.hash === "#" + active?.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function measureHeader() {
  document.documentElement.style.setProperty("--header-height", header.offsetHeight + "px");
  highlightSection();
}
measureHeader();
new ResizeObserver(measureHeader).observe(header);
window.addEventListener("scroll", highlightSection, { passive: true });

// Draw a twisted ring of ellipses, with nearer slices covering the far side.
const art = select("svg");
for (let i = 0; i < 100; i++) {
  const slice = document.createElementNS(art.namespaceURI, "ellipse");
  slice.setAttribute("rx", 68);
  slice.setAttribute("ry", 32);
  slice.setAttribute("transform", `rotate(${i * 3.6}) translate(94 0) rotate(${i * 5.4 + 30})`);
  art.append(slice);
}

// Animate each row once, keeping content visible if observers are unavailable.
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("arrived");
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll("section .row").forEach(row => reveal.observe(row));
}
