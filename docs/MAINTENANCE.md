# Maintenance

Use Node.js 22 or newer and Python 3.10 or newer. The asset and dashboard scripts have no npm dependencies.

~~~sh
node scripts/generate-assets.mjs
node scripts/generate-stats.mjs
python scripts/validate-assets.py
~~~

The package scripts expose the same commands as `generate:assets`, `generate:stats`, and `validate`. On Windows, use `npm.cmd` if PowerShell blocks `npm.ps1`.

## Refreshing visuals

- Edit labels, button styles, project copy, and service lines in [generate-assets.mjs](../scripts/generate-assets.mjs). Update [README.md](../README.md) if the accessible text or a destination changes.
- Update the palette and common primitives in [design-tokens.mjs](../scripts/design-tokens.mjs).
- Replace a project WebP in [assets/screenshots](../assets/screenshots) with a new capture from the corresponding public route. Crop it to the key interface and use the filename already referenced by the generator. Keep it under 150 kB and retain meaningful sample data for the two tools.
- The asterisks on the stack cards identify technologies awaiting confirmation. The About page covers client work and day-to-day tools. The portfolio codebase substantiates React, Next.js, Tailwind CSS, TypeScript, Three.js, and QR Code Styling. Public samples show Sass and Shopify theme work. [Portfolio About](https://johnsemblante.com/about/) · [Portfolio repository](https://github.com/johnmsemblante/johnsemblante) · [Sass sample](https://github.com/johnmsemblante/createit) · [Shopify sample](https://github.com/johnmsemblante/shopifyclean)

## Dashboard data and refreshes

- **GitHub Stats** uses the official public user fields for repositories, gists, followers, following, and account creation. The checked-in snapshot reports 8 public repositories and an account creation date of January 21, 2019. [Public user API](https://api.github.com/users/johnmsemblante) · [GitHub REST user reference](https://docs.github.com/en/rest/users/users#get-a-user)
- **Most Used Languages** sums the reported bytes from the language endpoint for each owned public repository. Forks and private repositories are excluded. Archived public repositories are included. If GitHub reports more than five languages, the top four are shown and the rest are grouped into Other. Values are rounded to one decimal place. [GitHub REST language endpoint](https://docs.github.com/en/rest/repos/repos#list-repository-languages)
- **Contribution Activity** uses the dates and activity levels of the official, signed-out calendar, with a continuous date-range check. It keeps the latest successful graphic if GitHub changes or temporarily fails to return the public calendar. On the first run without a valid calendar, the card links to the native graph. The calendar HTML is an implementation detail of GitHub's public profile and may change. [Public calendar source](https://github.com/users/johnmsemblante/contributions) · [GitHub contribution visibility](https://docs.github.com/en/account-and-profile/concepts/contributions-on-your-profile)

The REST calls use the built-in `GITHUB_TOKEN` in Actions and work without credentials locally subject to GitHub’s public rate limit. The contribution request is always signed out. API failures stop the update before the existing dashboards are replaced. The workflow validates all assets before its optional publishing step.

The workflow runs on Mondays at 01:27 UTC (09:27 in Cebu) and can be started manually. It compares the generated files before committing and only stages the three dashboard SVGs. It has no push trigger. GitHub may delay scheduled runs or disable schedules on inactive public repositories. See [Setup](SETUP.md) for the two explicit publishing controls. [GitHub workflow schedule](https://docs.github.com/en/actions/using-workflows/events-that-trigger-workflows#schedule)
