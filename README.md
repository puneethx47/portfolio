# Puneeth R — Engineering Portfolio

**Java backend engineering, fintech APIs, and practical systems design.**

[Visit the live portfolio](https://puneethx47.github.io/portfolio/) · [GitHub profile](https://github.com/puneethx47) · [LinkedIn](https://www.linkedin.com/in/puneethr47/)

A personal portfolio presenting my software engineering experience, technical focus, and selected projects. It connects backend architecture to concrete examples through service-flow diagrams, case studies, and a focused skills overview.

## Highlights

- A timeline of my work on banking and lending software at Sensei Technologies.
- An LRU cache case study and a Banking Microservices learning project, with expandable diagrams on smaller screens.
- Three featured AI apps, plus a compact list of five more apps, the Puneeth UI Builder skill and two frontend projects. Only public repositories are linked.
- A four-row toolkit, certifications in About and one contact block.
- A keyboard-accessible résumé dialog with zoom and a downloadable public PDF. Both versions omit the phone number.
- Sticky navigation, visible keyboard focus and one-time section transitions that respect reduced motion.

## Technology

**HTML · CSS · Vanilla JavaScript · GitHub Pages**

The site needs no build step or npm packages. It serves the Manrope variable font locally under the [SIL Open Font License](assets/manrope-LICENSE.txt).

## Preview locally

Run the following commands with Python 3 installed.

```bash
git clone https://github.com/puneethx47/portfolio.git
cd portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local site](http://127.0.0.1:8000/). See [the UI audit](AUDIT.md) for measurements and screenshots.

## Customize the content

| Location | Content |
| :--- | :--- |
| [`index.html`](index.html) | Introduction, skills, experience, projects, credentials, contact links, and metadata |
| [`styles.css`](styles.css) | Colors, typography, layout, responsive rules, and reduced-motion styling |
| [`script.js`](script.js) | Navigation, section reveals, project disclosure and résumé controls |
| [`assets/`](assets/) | Résumé preview, certificates, font and license |
| [`assets/Puneeth_R_Resume_Public.pdf`](assets/Puneeth_R_Resume_Public.pdf) | Current public résumé PDF with the phone number removed |
| [`og.png`](og.png) | Social sharing preview |
| [`favicon.svg`](favicon.svg) | Site icon |

When changing the deployment URL, update the canonical URL and Open Graph/Twitter URLs in `index.html`. Stylesheet and script query strings are versioned there for cache refreshes.

## Publish

The live site is served through GitHub Pages at the link above. Content changes belong on this repository's `main` branch. Manage the deployment in the repository’s Pages settings.

## Contact

[puneethr1954@gmail.com](mailto:puneethr1954@gmail.com) · [LinkedIn](https://www.linkedin.com/in/puneethr47/)
