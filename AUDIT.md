# Portfolio UI audit

## Baseline

The local page matched the AI project update in GitHub commit `25045a2`. I inspected it at three viewport sizes before editing. Heights are CSS pixels with the résumé closed.

| Viewport | Page height | AI projects | Toolkit |
| --- | ---: | ---: | ---: |
| 360 × 800 | 14,547 | 4,660 | 2,326 |
| 768 × 1024 | 12,829 | 3,938 | 1,548 |
| 1440 × 900 | 9,210 | 1,895 | 1,271 |

All three layouts fit the viewport horizontally. Nine AI cards linked to private repositories, two links opened the same email address and three controls opened the résumé. The existing viewer was a native dialog with zoom controls. It lacked a PDF download. The cache workload link had a small tap target. The footer used a placeholder while waiting for a third-party count.
