# Visual review

Reviewed on December 2, 2026. These captures are from the local README rendered with GFM and GitHub-style Markdown CSS in Chrome.

[Desktop, dark theme](previews/desktop-dark.webp) · [Mobile, light theme](previews/mobile-light.webp)

| Reference area | Result |
| --- | --- |
| Hero | Preserves the split composition, oversized two-line name, gradient surname, blue and violet lighting, and four independent actions. The original workstation illustration has tighter framing than the reference. Narrow screens stack the artwork and metadata below the name. |
| About and stack | The native introduction shares a row with What I Do on desktop. At phone widths, the card takes a full row and the introduction follows. The five technology cards sit in one row at the tested desktop width and wrap to two columns on phones. |
| Projects | The blue-violet, purple, and teal cards use real interface captures. Their links remain separate and the cards stack on phones. The gallery link follows the cards. |
| Activity | The three cards align on desktop and stack on phones. The public snapshot reports 8 repositories and January 21, 2019 as the join date. The heatmap and language proportions reflect the actual account data. |
| Closing | The artwork and copy retain the violet-to-navy treatment. A separate row keeps each of the three links clickable and lets them wrap. |

Browser checks covered 1280 px desktop in both themes, 640 px tablet, 390 px dark mobile, and 360 px light mobile. The hero selected the intended theme or size variant. Images loaded and the page stayed within the viewport width at all tested sizes.

The asset validator passed 53 SVG and WebP files and 29 distinct README images. All six unique portfolio destinations returned HTTP 200. Actionlint passed the workflow. Isolated failure checks confirmed that a REST failure preserves the dashboard, a malformed calendar retains the last heatmap, and a first run without a calendar yields the native graph link.

The live GitHub profile may space its README differently from the local preview. Check the published profile after following [Setup](SETUP.md).
