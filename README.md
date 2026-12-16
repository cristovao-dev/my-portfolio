# Cristovao Freitas Portfolio

A lightweight portfolio presenting skills, GitHub project previews, and playable browser games.

The Commute design is a small Porto street block at dusk: an isometric scene with
an office, an arcade and a phone shop that link to work, games and apps, and a tram
arriving at the platform. Every section is a stop on a line, and the projects form a
departures board. The current QA role and key certifications are in the first screen;
professional history, skills, and all qualifications follow below. Earlier roles and
certification details expand on demand. Fonts (Overpass and Rubik) are self-hosted in
`assets/fonts/`; DESIGN.md describes the system.

## Local preview

Open `index.html` in a browser. No build step is required.

## GitHub Pages

The public `cristovao-dev/my-portfolio` repository publishes
[this site](https://cristovao-dev.github.io/my-portfolio/) from the `main`
branch and root folder.

Asset URLs in `index.html` include a release version to prevent cached styles
and scripts from mixing with updated HTML. Bump that version when publishing
changes to those assets.

The projects section is a curated selection of 17 projects from
`cristovao-dev` as of December 2026, shown by their product names. Private
repositories appear as short previews without source links. Do not automatically
add every repository when refreshing the list; add projects when they are ready
to be shown. Project data (and the filter counts) is in `script.js`; the two
featured game covers are in `index.html` and their play links also appear in
the list.
