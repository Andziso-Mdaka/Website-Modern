# U2Me website (preview)

Static site: plain HTML, CSS and JavaScript. No build step and nothing to install.

- `index.html`: all page content
- `css/style.css`: styles, light and dark mode
- `js/site.js`: size finder, swipe cards, cart, gallery, dark mode switch
- `img/`, `fonts/`: photos and fonts

## Host on Vercel

1. Push the contents of this folder to a GitHub repository, with `index.html` at the top level.
2. In Vercel, choose Add New > Project and import the repository.
3. Framework Preset: Other. Leave Build Command and Output Directory empty. Deploy.

If you push the whole U2me folder instead, set Root Directory to `Website Modern`.

## Before it goes live

- Checkout and the contact form are not connected. Look for "Preview only" in `js/site.js`.
- `index.html` has a `noindex` tag so Google does not list this copy next to the live store. Remove it at launch.
- The FAQ answers and the new wording need the client's approval.
