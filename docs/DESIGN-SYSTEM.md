# Design system

The reference places the name and introduction at the left of a cinematic workstation, followed by a compact introduction, five stack cards, three projects, three activity panels, and a closing invitation. The README keeps that order behind the native GitHub profile.

| Role | Dark | Light |
| --- | --- | --- |
| Canvas | `#0D111A` | `#F6F8FF` |
| Card | `#121A27` | `#FFFFFF` |
| Elevated surface | `#182232` | `#EDF1FB` |
| Border | `#364459` | `#BAC8E0` |
| Primary text | `#F0F6FC` | `#18213C` |
| Secondary text | `#B7C3D6` | `#323E5A` |
| Accents | Blue, cyan, violet, green | Blue, cyan, violet, green |

The shared SVG palette, system font stack, icon strokes, and basic shapes live in [design-tokens.mjs](../scripts/design-tokens.mjs). The hero and closing banner use dedicated dark, light, and narrow variants. The stack, project, and analytics cards retain their dark surfaces in both modes with their own borders and text contrast.

| Component | SVG canvas | Layout |
| --- | --- | --- |
| Hero | 1200 × 400 or 640 × 638 | Split desktop composition and stacked mobile illustration |
| Navigation | 150–204 × 48 | Independently linked SVG buttons that wrap |
| What I Do | 510 × 247 | Floats beside the Markdown introduction and stacks when the text cannot fit |
| Technology stack | 270 × 202 | Five equal-width cards that wrap with the README |
| Projects | 408 × 251 | Three independent links with live screenshots and captions |
| Dashboard | 255, 268, and 426 × 182 | Three cards with a shared height |
| Closing | 1200 × 147 or 640 × 196 | Banner with a separate row of linked buttons |

GitHub's documented picture syntax selects variants. SVGs embed their image data and avoid scripting, font downloads, and third-party requests while they render. Native headings and links preserve navigation and image descriptions are available as alt text. [GitHub’s README picture guide](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/quickstart-for-writing-on-github#making-an-image-change-depending-on-the-users-theme)

## Workstation artwork

The built-in ImageGen tool created the workstation. The production WebP is [workstation.webp](../assets/hero/workstation.webp). The SVG generator embeds it alongside separately rendered typography.

> Create just the illustrated workstation from the user-supplied dark premium developer portfolio hero reference, as a standalone 4:3 landscape image. High-end cinematic 3D product illustration. Three-quarter isometric view from slightly above, black-indigo laptop open toward the viewer with a dark screen featuring realistic abstract code lines and a bright blue developer angle-bracket glyph. Metallic blue keyboard deck, believable bevels. Thin futuristic slate desk platform extending to the corners with fine contours, low saturation blue and violet underlight, physically believable contact shadows, a small green desk plant at left behind the laptop, a matte navy coffee mug at right foreground. Around the display float four small beveled dark translucent glass tiles with recognizable React cyan atom, WordPress white W in a circle, WooCommerce violet chat bubble, and Shopify green shopping bag, plus one small abstract purple system panel. Favor midnight navy #0d111a, electric cobalt, cool cyan and restrained violet. Match the reference illustration's realistic shadows, glass edges, and layered depth. Background is uniformly near-black navy at the outer edges so it blends into a dark banner. Keep entire objects comfortably in frame, fill the frame with the workstation, no face, no profile UI, no headline, no watermark. The laptop and desk are the main focus.

## Technology marks and screenshots

The vendored Devicon marks are from v2.17.0. The Claude, Elementor, GitHub Copilot, and Shopify marks come from Simple Icons 14.15.0. The marks identify the products and are subject to each brand’s terms. The UI/UX, REST API, ACF, Divi, Codex, and Cursor tiles use original symbols alongside the product names. [Devicon](https://github.com/devicons/devicon/tree/v2.17.0) · [Devicon MIT notice](../assets/icons/DEVICON-LICENSE.txt) · [Simple Icons 14.15.0](https://github.com/simple-icons/simple-icons/tree/14.15.0/icons) · [Simple Icons CC0 notice](../assets/icons/SIMPLE-ICONS-LICENSE.txt) · [Simple Icons licensing and trademarks](https://github.com/simple-icons/simple-icons/blob/develop/DISCLAIMER.md)

The project artwork uses Chrome captures of the published pages. The QR screenshot contains a code generated for the portfolio URL. The calculator screenshot uses sample inputs of ₱500 selling price, ₱200 cost per sale, and ₱6,000 fixed monthly bills, which yields 20 sales per month. The portfolio portrait is part of the live homepage capture. [Portfolio](https://johnsemblante.com/) · [QR Code Generator](https://johnsemblante.com/tools/qr-code-generator/) · [Negosyo Startup Calculator PH](https://johnsemblante.com/tools/business-startup-calculator/)
