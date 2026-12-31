# SoftSpace

The website of SoftSpace, an independent digital studio run by Muhamad Fadil. It holds five case studies, a page of interactive browser experiments, short technical notes and a project inquiry form, in English and Indonesian.

**[Open the website](https://softspace-portofolio.vercel.app/)** or go straight to **[the Lab](https://softspace-portofolio.vercel.app/lab.html)**.

![SoftSpace: websites designed and built by Muhamad Fadil, with three project screenshots](assets/images/og-home.jpg)

## What is inside

### Case studies

Each one covers the brief, the decisions, and what the project does not do. Demos and prototypes are labelled as such.

| Project | Type | Case study | Live |
| --- | --- | --- | --- |
| JelajahNusa | Travel website | [Read](https://softspace-portofolio.vercel.app/work/jelajahnusa.html) | [Open](https://softfar.github.io/JelajahNusa-Discover-Indonesia/) |
| CareConnect | Web app prototype | [Read](https://softspace-portofolio.vercel.app/work/careconnect.html) | [Open](https://softfar.github.io/CareConnect/) |
| NusaProperti | Property website | [Read](https://softspace-portofolio.vercel.app/work/nusaproperti.html) | [Open](https://softfar.github.io/NusaProperty-NEW/) |
| Arunika Perfume | E-commerce demo | [Read](https://softspace-portofolio.vercel.app/work/arunika-perfume.html) | [Open](https://softfar.github.io/arunika-parfume-demos/) |
| Wellora | Health app landing page | [Read](https://softspace-portofolio.vercel.app/work/wellora.html) | [Open](https://softfar.github.io/wellora-rpl/) |

### The Lab

Twelve experiments in physics, generative drawing, typography, color, cursors, sound and code. They work with a mouse, touch or keyboard, and each has its own link, such as [`lab.html#waves`](https://softspace-portofolio.vercel.app/lab.html#waves).

![SoftSpace Lab: twelve experiments you can play with, beside a flowing line drawing](assets/images/og-lab.jpg)

### Field Notes

[Five short articles](https://softspace-portofolio.vercel.app/notes.html) about problems met while building these projects, with the code that solved them.

## Built with

- HTML, CSS and JavaScript, without a framework or a build step for hosting
- Canvas 2D and the Web Audio API for the Lab
- [GSAP](https://gsap.com/) with ScrollTrigger for scroll motion, loaded from a CDN
- Space Grotesk and JetBrains Mono from Google Fonts, icons from Font Awesome
- [Formspree](https://formspree.io/) for the inquiry form
- Vercel for hosting

## Run it locally

Clone the repository and serve the folder with any static server. With Python installed:

```bash
git clone https://github.com/SoftFaR/Portofolio-Website.git
cd Portofolio-Website
python -m http.server 8000
```

Then open `http://localhost:8000`. There is nothing to install.

The form is connected to the studio's real inbox. If you reuse this code, replace the Formspree address in `index.html` with your own before testing it.

## Editing the content

| To change | Edit |
| --- | --- |
| Home page text and project list | `index.html` |
| Skills and timeline | `home.js` |
| Case studies | `tools/content/work.mjs`, then run the generator |
| Field Notes | `tools/content/notes.mjs`, then run the generator |
| Indonesian translations of Home and Lab | `i18n.js` |
| Public contact channels | `site-config.js` |

The generator needs [Node.js](https://nodejs.org/) and has no other dependencies:

```bash
node tools/build-pages.mjs
```

It rewrites `work/`, `notes/`, `notes.html`, `404.html`, `sitemap.xml` and `robots.txt`. Edit the source files instead of those pages, because manual changes there are overwritten.

## Project structure

```text
index.html, lab.html     Home and the Lab
work/, notes/            Generated case studies and articles
style.css                Shared styles
studio.css, lab.css      Styles for the studio pages and the Lab
script.js                Navigation, menu and scroll effects
home.js, contact.js      Home page data and the inquiry form
lab*.js                  Lab workbench and experiments
i18n.js                  English and Indonesian switch
tools/                   Page generator and its content
assets/                  Images and icons
```

## Accessibility and privacy

- Animations respect the reduced motion setting, and Lab experiments can be paused.
- Lab experiments can be used from the keyboard.
- The form shows a success message only after Formspree confirms the submission.
- Microphone and audio files in the Sound Visualizer are processed in the browser. They are not recorded or uploaded.

## Contact

For a project, use the [inquiry form](https://softspace-portofolio.vercel.app/#contact) or message [@softspace.dev](https://www.instagram.com/softspace.dev) on Instagram.
