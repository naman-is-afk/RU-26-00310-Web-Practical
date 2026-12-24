"use strict";

function renderList(listEl, items) {
  if (!listEl || !Array.isArray(items)) return;
  listEl.textContent = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = String(item);
    listEl.appendChild(li);
  });
}

function initPortfolio(doc, cfg) {
  if (!doc || !cfg) return;
  renderList(doc.getElementById("education-list"), cfg.qualifications);
  renderList(doc.getElementById("skills-list"), cfg.skills);

  const yearEl = doc.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

if (typeof document !== "undefined") {
  const run = () => initPortfolio(document, window.SITE_CONFIG);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { renderList, initPortfolio };
}
