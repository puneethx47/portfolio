# Portfolio UI audit

12 December 2026 · Local preview at [127.0.0.1:8000](http://127.0.0.1:8000/)

## Before and after

The starting site matched the AI project update in GitHub commit `25045a2`. I measured page and section heights in CSS pixels at the same three viewport sizes before and after editing. These are the default views with the résumé closed and additional projects collapsed on the updated page. The links show the top of each page at its original viewport size.

| Viewport | Full page | Shorter by | AI projects | Toolkit | Screenshots |
| --- | ---: | ---: | ---: | ---: | --- |
| 360 × 800 | 14,547 → 6,021 | 58.6% | 4,660 → 1,055 | 2,326 → 908 | [Before](audit/before-360.jpg) · [After](audit/after-360.jpg) |
| 768 × 1024 | 12,829 → 4,226 | 67.1% | 3,938 → 627 | 1,548 → 546 | [Before](audit/before-768.jpg) · [After](audit/after-768.jpg) |
| 1440 × 900 | 9,210 → 4,497 | 51.2% | 1,895 → 639 | 1,271 → 530 | [Before](audit/before-1440.jpg) · [After](audit/after-1440.jpg) |

All three layouts fit horizontally before and after. The largest reduction came from featuring three AI projects and shortening the toolkit. The original résumé viewer already used a native dialog. Its image stayed outside the document flow in both measurements.

## Findings and changes

| Finding | Change |
| --- | --- |
| Nine AI cards offered links to private repositories. | Replaced those links with muted “Private repo” text. Banking Microservices also has a private label. The LRU cache, calculator and portfolio retain their public repository links. |
| AI cards, status chips and separate frontend cards competed with the backend work. | Led with the LRU cache design trade-off and a short banking learning project. Featured MCP Trading Simulator, Deep Research Assistant and Browser Sidekick. “Show more” reveals five other apps, one skill and two frontend projects. The course credit fits on one line at 360px. |
| Two email links and three résumé controls repeated the same actions. | Kept one contact block, the navigation and hero résumé controls, and the primary case study link. “Get in touch” is the single accent button and leads to Contact. The dialog offers zoom and a public PDF download. |
| The footer showed a placeholder while waiting for a third-party count. | Removed the counter and network request. |
| Multiple small label styles and extra sketch captions made content harder to scan. | Used direct headings, a four-step drawing, a two-role experience timeline and four compact toolkit rows. Certifications now sit in About. |
| The old theme color differed from the requested dark surface. | Matched the theme color to espresso, used burnt orange on light backgrounds and a lighter orange on espresso. A small availability marker is the only lime accent. |

## Content checks

- The public résumé and the latest résumé source I checked list Software Engineer from July 2022 to present, preceded by Software Engineer Intern from March to June 2022. Neither confirmed a Senior title.
- I found no verified query or batch improvements to quantify. The [cache workload instructions](https://github.com/puneethx47/lru-cache#try-the-workload-api) describe how to run the test, without a measured result to quote. The HTML has TODOs for measured impact and for throughput and p95/p99 with workload settings.
- The [course credit](https://github.com/ed-donner/agents) covers eight apps. The UI Builder skill is a separate entry.

## Verification

- At all three widths, the document matched the viewport width, the default view had one email link, and no private repository labels were clickable. Visible controls measured at least 44 × 44 CSS pixels. The expanded project list also fit at 360px and used one line per entry at 1440px.
- Tested the mobile menu, sticky section offsets and active navigation, and both states of the project button. Its expanded state matched the list visibility.
- Tested both résumé launchers at 360px. Tab and Shift+Tab wrapped between the download link and close button, zoom reached 125%, and Escape returned focus to the hero button or the mobile menu trigger. The preview image loaded and the downloadable public PDF returned HTTP 200.
- One IntersectionObserver reveals sections once using opacity and a 14px translation over 480ms. In a local test copy that forced the reduced-motion CSS and JavaScript branches, scrolling was automatic, no reveals were pending and no elements had active transitions or animations. The operating system setting was unchanged.
- axe-core 4.14.1 checked WCAG 2.0 and 2.1 A and AA rules plus best practices. An initial scan caught intermediate opacity during reveals. After the transitions settled, axe reported zero violations in the default, expanded and résumé states at all three widths and the menu at 360px and 768px. Automated tests cover only part of accessibility.
- All 25 distinct in-page fragment and ARIA references resolved, all 29 IDs were unique, and the local page and nine assets returned HTTP 200. The skip link, structured data, Open Graph, Twitter metadata and original social image remain. JavaScript syntax and Git whitespace checks passed.

### Color contrast

Ratios use WCAG relative luminance, with a 4.5 to 1 minimum for normal text.

| Color pair | Contrast |
| --- | ---: |
| Light orange `#ff935d` on espresso `#2b1c17` | 7.48:1 |
| Lime `#cae975` on espresso, checked for reference only | 12.04:1 |
| Burnt orange `#b34013` on paper `#fcfaf6` | 5.50:1 |
| Burnt orange on sand `#f5f1ea` | 5.10:1 |
| Muted text `#665b53` on sand | 5.85:1 |

### Lighthouse mobile

**Scores remain unverified.** The targets are Performance 90+, Accessibility 95+, Best Practices 95+ and SEO 95+. Lighthouse 12.8.2 could not start a browser. The local sandbox denied Chromium permission to register its macOS communication port, and automatic approval review rejected launching Chromium outside the sandbox. The browser checks above do not produce Lighthouse scores.

To reproduce the mobile audit from a machine where Chrome can launch, run the [local preview](README.md#preview-locally) and use the following command.

```sh
npx --yes lighthouse@12.8.2 http://127.0.0.1:8000/ --only-categories=performance,accessibility,best-practices,seo --output=html --output-path=/tmp/portfolio-mobile.html
```

## Files

- `index.html` contains the revised content, landmarks, drawing, project list and dialog.
- `styles.css` and `favicon.svg` define the responsive design and visual identity.
- `script.js` handles navigation, disclosures, the résumé and motion preferences.
- `assets/manrope-latin.woff2` and `assets/manrope-LICENSE.txt` provide the local font and its license.
- `README.md` covers setup and maintenance. The six screenshots are in `audit/`.
