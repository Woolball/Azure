# Azure

A minimal [Ghost](https://ghost.org) theme for professional portfolios: your projects and writing, set in a calm reading column.

**Demo: [halabi.me](https://halabi.me)** · Ghost 6 · MIT license

![Azure on halabi.me](docs/screenshot.png)

## Install

1. Download [azure.zip](https://github.com/Woolball/Azure/raw/main/dist/azure.zip).
2. In Ghost Admin, open **Settings → Design & branding → Change theme → Upload theme**, choose the zip and activate it.

## Set up your site

1. **Hero.** The homepage opens with your publication cover image (**Settings → Design & branding → Brand**), and the headline, intro and buttons from the theme settings.
2. **Accent colour.** Buttons, links and icons use Ghost's accent colour (same Brand settings).
3. **Menus.** Primary navigation is the header menu, secondary navigation the footer menu.
4. **Projects.** Create a *page* for each project and give it the internal tag `#portfolio-case`, a feature image with alt text, and a custom excerpt. The homepage shows the five newest.
5. **Writing.** Publish regular *posts*. The homepage shows the four newest.
6. **Listing pages.** Create a page with the slug `projects` and one with the slug `writing`. Each shows its content as an intro, then the full list. The slug has to match exactly: it picks the layout, whatever the *Page URL* settings say.
7. **Contact.** Enter an address in *Contact email*. The primary button and any link to `#contact` (in a menu, use `/#contact`) then open a small contact pop-up. The address is never printed as plain text.

## Settings

| Setting | What it does | Default |
|---|---|---|
| Background color | Page background. Text switches between dark and light to stay readable. | `#ffffff` |
| Navigation layout | Logo on the left, in the middle, or stacked above the menu. | Logo on the left |
| Typography | Manrope (sans-serif), Libre Baskerville (serif) or JetBrains Mono. | Modern sans-serif |
| Footer text | Shown after "Site title © current year". | |
| Contact email | Turns on the contact pop-up. | |
| Hero layout | Cover image on the left or right. | Image Left |
| Primary / secondary header | Hero headline and intro. Basic HTML allowed. | |
| Primary CTA label, link | Main button. With a contact email it opens the pop-up; the link is the fallback. | Let's talk! · `/contact` |
| Secondary CTA label, link | Second button. | My services · `/services` |
| Portfolio title, page URL | Homepage section heading, label above project titles, and where "See all" goes. | Projects · `/projects` |
| Writings title, page URL | The same for writing. | Writing · `/writing` |

## What you get

- **Reading:** a 700px column with fluid type, wide and full-width images, an image lightbox, and clean print and PDF output.
- **Finding your way:** a label above each title that links back to its list, dates on posts, an "On this page" list beside long articles on wide screens, and two more projects or posts at the end of each one. Projects also end with a short contact prompt.
- **Motion:** a clicked card gives a short pulse, and pages glide a little along one axis: up into a new page, down on the way back. The mobile menu and contact pop-up arrive the same way. In browsers with View Transitions; none for visitors who prefer reduced motion.
- **Icons:** these emoji in the hero intro and in content become accent-coloured line icons: 🔍 🛠️ 🚀 ✨ 🧭 👥 👇 🎨 🦋 (the butterfly shows a briefcase).
- **Accessible:** skip link, keyboard-friendly menu and pop-up, WCAG AA contrast, ordered headings.
- **Light and private:** responsive WebP images, self-hosted fonts and a single script. The theme loads nothing from other servers (Ghost itself adds its search script).
- **A 404 page** with the site's header, footer and links onward.

## Customise

- **Design values** (colours, spacing, type scale, radii, timing) are CSS custom properties in `assets/css/tokens.css`.
- **Interface wording** ("Get in touch", "More projects", "On this page"…) is English, in `partials/article.hbs`, `partials/contact-dialog.hbs` and `assets/js/main.js`.
- **Icons** are mapped from emoji in `assets/js/main.js` ([Bootstrap Icons](https://icons.getbootstrap.com) paths).

## Develop

You need [Node.js](https://nodejs.org).

```bash
npm ci        # install
npm run dev   # build, then rebuild on change
npm test      # check the theme with gscan
npm run zip   # build dist/azure.zip
```

Templates are Handlebars, at the root and in `partials/`. `assets/css/screen.css` imports the stylesheets in order (tokens, base, lightbox, fonts, theme, article, print); it and `assets/js/main.js` compile to `assets/built/`. To preview, run Ghost 6 locally (the official Docker image works) with this folder as `content/themes/azure`.

Issues and pull requests are welcome.

## License and credits

MIT © 2025–2026 Ammar Halabi, see [LICENSE](LICENSE). Loosely based on Ghost's [Solo](https://github.com/TryGhost/Solo) theme and inspired by [Medium](https://medium.com). Icons: [Bootstrap Icons](https://icons.getbootstrap.com) (MIT). Fonts: Manrope, Libre Baskerville and JetBrains Mono, under the [SIL Open Font License 1.1](assets/fonts/OFL.txt).
