// Builds the pages from content.js. You shouldn't need to edit this.
function el(tag, attrs, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) if (v) n.setAttribute(k, v);
  n.append(...kids.filter(Boolean));
  return n;
}
const $ = (s) => document.querySelector(s);
const projectUrl = (p) => "project.html?p=" + encodeURIComponent(p.slug);
const titleOf = (p) => p.title || "Untitled project";

function picture(src, alt, blankText, cls) {
  return src
    ? el("img", { src, alt: alt || " ", class: cls, loading: "lazy" })
    : el("div", { class: "blank " + (cls || "") }, el("span", {}, blankText));
}

function home() {
  const list = $("#projects");
  SITE.projects.forEach((p) => {
    list.append(el("li", {},
      el("a", { href: projectUrl(p) },
        picture(p.cover, p.coverAlt, "Project photo"),
        el("h3", {}, titleOf(p))),
      el("p", {}, p.summary || "One sentence on what it is and what it had to do.")));
  });
  const strip = $("#recent");
  SITE.sketches.slice(0, 4).forEach((s) =>
    strip.append(el("li", {}, picture(s.src, s.alt, "Sketch"))));

  const range = $("#ink"), rect = $("#inked rect"), edge = $("#edge");
  const draw = () => {
    const x = range.value * 12;
    rect.setAttribute("width", x);
    edge.setAttribute("x1", x);
    edge.setAttribute("x2", x);
  };
  range.addEventListener("input", draw);
  draw();
}

function project() {
  const slug = new URLSearchParams(location.search).get("p");
  const i = SITE.projects.findIndex((p) => p.slug === slug);
  const main = $("main");
  if (i < 0) {
    $("#title").append(el("h1", {}, "Project not found"));
    main.append(el("p", {}, el("a", { href: "index.html#work" }, "See all projects")));
    return;
  }
  const p = SITE.projects[i];
  document.title = titleOf(p) + " | Luke Hansen";
  $("#title").append(el("h1", {}, titleOf(p)),
    el("p", { class: "lead" }, p.summary || "One sentence on what it is and what it had to do."));
  main.append(picture(p.cover, p.coverAlt, "Main photo or render", "cover"));

  const facts = el("dl", { class: "facts" });
  [["Dates", p.dates], ["My part", p.role], ["Tools", p.tools]].forEach(([k, v]) =>
    facts.append(el("div", {}, el("dt", {}, k), el("dd", {}, v || "To be added"))));

  const body = el("div", { class: "story" });
  [["Problem", p.problem, "What needed solving, and for whom."],
   ["Constraints", p.constraints, "Size, weight, cost, time, rules, materials."],
   ["Design decisions", p.decisions, "The options considered and why this one won."],
   ["Analysis", p.analysis, "Calculations, simulations and the assumptions behind them."],
   ["Results", p.results, "Measured numbers next to the targets."],
   ["What I'd change", p.change, "What failed or surprised, and the next version."]
  ].forEach(([h, text, hint]) => body.append(el("section", {}, el("h2", {}, h),
    ...(text ? text.split("\n\n").map((t) => el("p", {}, t)) : [el("p", { class: "hint" }, hint)]))));
  main.append(el("div", { class: "columns" }, facts, body));

  const shots = p.images && p.images.length ? p.images
    : [{ caption: "Early sketch" }, { caption: "CAD model" }, { caption: "Finished part" }];
  const gallery = el("div", { class: "gallery" });
  shots.forEach((s) => gallery.append(el("figure", {}, picture(s.src, s.alt, "Image"),
    s.caption && el("figcaption", {}, s.caption))));
  main.append(gallery);

  if (p.links && p.links.length) main.append(el("ul", { class: "links" },
    ...p.links.map((l) => el("li", {}, el("a", { href: l.url }, l.label)))));

  const next = SITE.projects[(i + 1) % SITE.projects.length];
  if (next !== p) main.append(el("p", { class: "next" }, "Next project: ",
    el("a", { href: projectUrl(next) }, titleOf(next))));
}

function sketchbook() {
  const wall = $("#wall");
  SITE.sketches.forEach((s) => {
    const p = SITE.projects.find((x) => x.slug === s.project);
    const label = [s.title || (s.src ? "" : "Sketch title"), s.date].filter(Boolean).join(", ");
    wall.append(el("figure", {},
      s.src ? el("a", { href: s.src }, picture(s.src, s.alt || s.title)) : picture("", "", "Sketch"),
      el("figcaption", {}, label, p && " for ", p && el("a", { href: projectUrl(p) }, titleOf(p)))));
  });
}

function about() {
  $("#photo").append(picture(SITE.photo, "Luke Hansen", "Photo of you"));
  const bio = $("#bio");
  if (SITE.about.length) SITE.about.forEach((t) => bio.append(el("p", {}, t)));
  else bio.append(el("p", { class: "hint" }, "A short bio: what you study, what you like building, and what you want to work on next."));
  const links = el("ul", { class: "links" });
  if (SITE.email) links.append(el("li", {}, el("a", { href: "mailto:" + SITE.email }, SITE.email)));
  if (SITE.github) links.append(el("li", {}, el("a", { href: SITE.github }, "GitHub")));
  if (SITE.resume) links.append(el("li", {}, el("a", { href: SITE.resume }, "Résumé (PDF)")));
  bio.append(links);
}

({ home, project, sketchbook, about })[document.body.dataset.page]();
