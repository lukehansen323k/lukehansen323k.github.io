# Portfolio

A plain HTML, CSS and JavaScript site. There is no build step: GitHub Pages serves the files as they are, and opening `index.html` on your computer shows the same thing.

## Add a project

1. Put its images in `images/`. Resize photos to about 2000 px wide first, and link to videos instead of uploading them.
2. Open `content.js` and fill in one of the entries under `projects`. Copy the first entry to add more.
3. Commit. The site updates in a minute or two.

The first project in the list gets the large slot on the home page, so reorder the list to change what people see first. In the longer text fields, `\n\n` starts a new paragraph.

## Add a sketch

Add the image to `images/`, then add a line to `sketches` in `content.js`. Set `project` to a project's `slug` to link the two.

## Other edits

- Bio, email, résumé and photo: the top of `content.js`
- Home page headline and airplane drawing: `index.html`
- Colors and type: the top of `style.css` (the sky gradient is the `.sky` block)

The typeface is Archivo, used under the SIL Open Font License (`fonts/OFL.txt`).
