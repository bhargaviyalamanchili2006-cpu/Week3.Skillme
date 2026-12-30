const $ = id => document.getElementById(id);
const PROFILE = "https://github.com/bhargaviyalamanchili2006-cpu";
const tags = list => list.map(t => `<span class="tag">${t}</span>`).join(" ");

// Mobile menu
$("menu-btn").onclick = () => {
  $("menu-btn").setAttribute("aria-expanded", $("nav").classList.toggle("open"));
};
$("nav").onclick = () => {
  $("nav").classList.remove("open");
  $("menu-btn").setAttribute("aria-expanded", false);
};

// Dark mode (remembered after refresh)
function setTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  $("theme-btn").textContent = theme === "dark" ? "Light mode" : "Dark mode";
}
setTheme(localStorage.getItem("theme") || "light");
$("theme-btn").onclick = () => {
  const theme = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("theme", theme);
  setTheme(theme);
};

// Project cards and filters
const projects = [
  { name: "Personal Portfolio Website", text: "A responsive personal website presenting my background, skills and projects.", tech: ["HTML/CSS", "JavaScript"] },
  { name: "Data Analysis & Visualization", text: "Exploring datasets and visualizing useful trends using Python.", tech: ["Python"] },
  { name: "AI Concepts & Mini-App", text: "A practice project applying foundational artificial intelligence concepts.", tech: ["AI", "Python"] },
  { name: "[Project 4 name]", text: "[Project 4 description]", tech: ["HTML/CSS"] }
];

function showProjects(filter) {
  $("project-list").innerHTML = projects
    .filter(p => filter === "All" || p.tech.includes(filter))
    .map(p => `<article class="card"><h3>${p.name}</h3><p>${p.text}</p>${tags(p.tech)}<br><a href="${PROFILE}">View Project →</a></article>`)
    .join("");
  [...$("filters").children].forEach(b => b.classList.toggle("active", b.textContent === filter));
}
["All", "HTML/CSS", "JavaScript", "Python", "AI"].forEach(name => {
  const button = document.createElement("button");
  button.textContent = name;
  button.onclick = () => showProjects(name);
  $("filters").append(button);
});
showProjects("All");

// GitHub repositories
let repos = [];
const escapeHtml = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function showRepos() {
  const chosen = $("language").value;
  $("repo-list").innerHTML = repos
    .filter(r => chosen === "All" || r.language === chosen)
    .map(r => `<article class="card"><h3>${escapeHtml(r.name)}</h3><p>${escapeHtml(r.description || "No description yet.")}</p><p>${escapeHtml(r.language || "Not specified")} · ⭐ ${r.stargazers_count}</p><a class="accent" href="${r.html_url}" target="_blank" rel="noopener">View repository →</a></article>`)
    .join("");
}

async function loadRepos() {
  try {
    const response = await fetch("https://api.github.com/users/bhargaviyalamanchili2006-cpu/repos?per_page=100&sort=updated");
    if (!response.ok) throw new Error(response.status);
    repos = (await response.json()).sort((a, b) => b.stargazers_count - a.stargazers_count);
    [...new Set(repos.map(r => r.language).filter(Boolean))]
      .forEach(l => $("language").add(new Option(l, l)));
    $("status").textContent = repos.length ? "" : "No public repositories yet.";
    showRepos();
  } catch (error) {
    $("status").textContent = "Couldn't load repositories. Please try again later.";
  }
}
$("language").onchange = showRepos;
loadRepos();
