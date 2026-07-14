/* =========================================================================
   EDIT THIS FILE to put in your team's real content.
   This one file feeds every page (publications.html, datasets.html, ...) —
   you never need to touch the .html or .css files to update content.
   ========================================================================= */

/* -------------------------------------------------------------------------
   1. PUBLICATIONS — each links out to its Google Scholar entry.
   ------------------------------------------------------------------------- */
const PUBLICATIONS = [
  {
    title: "Title of your first paper goes here",
    venue: "Conference / Journal name",
    year: "2025",
    scholarUrl: "https://scholar.google.com/citations?user=YOUR_ID"
  },
  {
    title: "Title of your second paper goes here",
    venue: "Conference / Journal name",
    year: "2024",
    scholarUrl: "https://scholar.google.com/citations?user=YOUR_ID"
  },
  // Add more publications by copying the block above.
];

/* -------------------------------------------------------------------------
   2. DATASETS — each can be mirrored on several platforms.
      Add or remove entries inside `mirrors` freely.
   ------------------------------------------------------------------------- */
const DATASETS = [
  {
    title: "Name of your dataset",
    meta: "Short one-line description of what it contains",
    mirrors: [
      { label: "Kaggle",   url: "https://www.kaggle.com/datasets/your-dataset" },
      { label: "Mendeley", url: "https://data.mendeley.com/datasets/your-id" },
      { label: "GitHub",   url: "https://github.com/your-org/your-dataset" },
    ]
  },
  {
    title: "Name of your second dataset",
    meta: "Short one-line description of what it contains",
    mirrors: [
      { label: "Kaggle", url: "https://www.kaggle.com/datasets/your-dataset-2" },
      { label: "GitHub", url: "https://github.com/your-org/your-dataset-2" },
    ]
  },
];

/* -------------------------------------------------------------------------
   3. CODE & FIGURES — one entry per paper, linking to its GitHub repo.
   ------------------------------------------------------------------------- */
const RESOURCES = [
  {
    title: "Code + figures for: Title of your first paper",
    meta: "Implementation, notebooks, and figure-generation scripts",
    githubUrl: "https://github.com/your-org/paper-1-repo"
  },
  {
    title: "Code + figures for: Title of your second paper",
    meta: "Implementation, notebooks, and figure-generation scripts",
    githubUrl: "https://github.com/your-org/paper-2-repo"
  },
];

/* -------------------------------------------------------------------------
   4. WALKTHROUGHS — one video per project, linking to YouTube.
   ------------------------------------------------------------------------- */
const VIDEOS = [
  {
    title: "How we built: Title of your first paper",
    meta: "Start-to-finish walkthrough of the project",
    youtubeUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
  },
];

/* -------------------------------------------------------------------------
   5. ACHIEVEMENTS — announced on LinkedIn, linked here.
   ------------------------------------------------------------------------- */
const ACHIEVEMENTS = [
  {
    title: "Short description of the achievement",
    meta: "e.g. Best Paper Award, Conference Name — 2025",
    linkedinUrl: "https://www.linkedin.com/posts/your-post-id"
  },
];

/* -------------------------------------------------------------------------
   6. TEAM — grouped by role. Each member links to their LinkedIn.
      `initials` is used for the placeholder avatar circle;
      replace `photo` with an image path (e.g. "team/rafi.jpg") to use a
      real photo instead — just drop the image file next to index.html.
   ------------------------------------------------------------------------- */
const TEAM = [
  {
    group: "Principal Investigator",
    members: [
      { name: "Full Name", initials: "FN", role: "Principal Investigator", linkedinUrl: "https://www.linkedin.com/in/your-id", photo: null },
    ]
  },
  {
    group: "Core Members",
    members: [
      { name: "Full Name", initials: "FN", role: "Research Lead", linkedinUrl: "https://www.linkedin.com/in/your-id", photo: null },
      { name: "Full Name", initials: "FN", role: "Research Lead", linkedinUrl: "https://www.linkedin.com/in/your-id", photo: null },
    ]
  },
  {
    group: "Members",
    members: [
      { name: "Full Name", initials: "FN", role: "Member", linkedinUrl: "https://www.linkedin.com/in/your-id", photo: null },
      { name: "Full Name", initials: "FN", role: "Member", linkedinUrl: "https://www.linkedin.com/in/your-id", photo: null },
      { name: "Full Name", initials: "FN", role: "Member", linkedinUrl: "https://www.linkedin.com/in/your-id", photo: null },
    ]
  },
];

/* =========================================================================
   RENDER HELPERS — shared by every page. You shouldn't need to edit this.
   ========================================================================= */

function el(tag, className, html){
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html !== undefined) node.innerHTML = html;
  return node;
}

/** Renders a list of entries that each have exactly ONE destination link. */
function renderSingleLinkList(containerId, items, buildEntry){
  const container = document.getElementById(containerId);
  if (!container) return;
  items.forEach(item => {
    const { title, meta, url, stampLabel } = buildEntry(item);
    const li = el("li", "ledger-entry");
    li.innerHTML = `
      <a class="ledger-entry-link" href="${url}" target="_blank" rel="noopener noreferrer">
        <span class="ledger-num" aria-hidden="true"></span>
        <span class="ledger-main">
          <span class="ledger-title">${title}</span>
          <span class="ledger-meta">${meta}</span>
        </span>
      </a>
      <span class="ledger-stamp" aria-hidden="true">↗ ${stampLabel}</span>
    `;
    container.appendChild(li);
  });
}

/** Renders a list of entries that link out to MULTIPLE platforms (datasets). */
function renderMultiLinkList(containerId, items){
  const container = document.getElementById(containerId);
  if (!container) return;
  items.forEach(item => {
    const li = el("li", "ledger-entry");
    const chips = item.mirrors.map(m =>
      `<a class="chip" href="${m.url}" target="_blank" rel="noopener noreferrer">${m.label} ↗</a>`
    ).join("");
    li.innerHTML = `
      <div class="ledger-entry-link" style="cursor:default;">
        <span class="ledger-num" aria-hidden="true"></span>
        <span class="ledger-main">
          <span class="ledger-title">${item.title}</span>
          <span class="ledger-meta">${item.meta}</span>
          <span class="ledger-chips">${chips}</span>
        </span>
      </div>
    `;
    container.appendChild(li);
  });
}

/** Renders the team, grouped, onto the team page. */
function renderTeam(containerId){
  const teamContainer = document.getElementById(containerId);
  if (!teamContainer) return;
  TEAM.forEach(group => {
    const groupEl = el("div", "team-group");
    groupEl.appendChild(el("h3", null, group.group));
    const grid = el("div", "team-grid");
    group.members.forEach(m => {
      const card = el("a", "team-card");
      card.href = m.linkedinUrl;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      const avatarInner = m.photo
        ? `<img src="${m.photo}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`
        : m.initials;
      card.innerHTML = `
        <span class="avatar">${avatarInner}</span>
        <span class="team-name">${m.name}</span>
        <span class="team-role">${m.role}</span>
      `;
      grid.appendChild(card);
    });
    groupEl.appendChild(grid);
    teamContainer.appendChild(groupEl);
  });
}

/* ---------------- YEARS (used in header/footer on every page) ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".js-current-year").forEach(elm => {
    elm.textContent = new Date().getFullYear();
  });
});
