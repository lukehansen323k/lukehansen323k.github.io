/*
  Everything you edit lives in this file.
  Images go in the images/ folder; refer to them as "images/name.jpg".
  Leave a value as "" and the site shows a labeled blank, or hides the item.
*/
const SITE = {
  email: "",          // shown on the About page
  github: "https://github.com/lukehansen323k",
  resume: "",         // e.g. "resume.pdf" (put the file next to this one)
  photo: "",          // e.g. "images/me.jpg"
  about: [],          // one string per paragraph

  // The first project gets the large slot on the home page.
  projects: [
    {
      slug: "project-1",      // used in the page address: project.html?p=project-1
      title: "",
      summary: "",            // one sentence: what it is and what it had to do
      cover: "",              // main image
      coverAlt: "",           // describe the image for people who can't see it
      dates: "",
      role: "",               // exactly which parts were yours
      tools: "",
      problem: "",
      constraints: "",
      decisions: "",
      analysis: "",
      results: "",
      change: "",
      images: [],             // { src: "images/x.jpg", alt: "", caption: "" }
      links: []               // { label: "Source code", url: "https://..." }
    },
    { slug: "project-2" },
    { slug: "project-3" }
  ],

  // Newest first. Empty entries show as blank pages.
  sketches: [
    // { src: "images/sketch.jpg", alt: "", title: "", date: "", project: "project-1" }
    {}, {}, {}, {}, {}, {}
  ]
};
