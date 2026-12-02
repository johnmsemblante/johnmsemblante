# Setup and publishing

GitHub displays the README from the public [johnmsemblante/johnmsemblante repository](https://github.com/johnmsemblante/johnmsemblante) on the [profile](https://github.com/johnmsemblante). Keep `README.md` and the asset directories at the repository root. [GitHub profile README documentation](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme)

## Publish the profile

1. Review the changes and run `python scripts/validate-assets.py` from the repository root.
2. When ready to publish, stage the README, generated and source assets, scripts, workflow, and docs. Use explicit paths so the local reference file stays outside the commit.

   ~~~sh
   git add README.md .gitignore package.json assets scripts docs .github/workflows/update-profile.yml
   git diff --cached --stat
   git commit -m "Redesign GitHub profile README"
   git push origin main
   ~~~

3. Open the profile in a signed-out window and in the GitHub mobile layout. Check the workstation, the five stack cards, the three project cards, and the dashboard images. If assets are cached after an update, reload the profile after GitHub has refreshed the cached images.
4. In **Actions → Update GitHub profile dashboard → Run workflow**, use the default unchecked **Commit updated SVGs** input to test fetching and validation. Select that input to authorize the bot to commit changes for that run.
5. To authorize recurring dashboard commits, open **Settings → Secrets and variables → Actions → Variables** and create the repository variable `PROFILE_DASHBOARD_AUTO_COMMIT` with the value `true`. The scheduled job validates by default. If repository or branch policy blocks bot pushes, use the validation run and publish refreshed files through the normal review process. [GitHub Actions variables](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-variables) · [GITHUB_TOKEN permissions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/automatic-token-authentication)

## Configure the native profile

Open [GitHub public profile settings](https://github.com/settings/profile) and update the fields you want to show. [Personalizing a GitHub profile](https://docs.github.com/en/account-and-profile/tutorials/personalize-your-profile)

| Field | Suggested setting |
| --- | --- |
| Name | John Clark Semblante |
| Profile photo | Use an existing professional headshot you own. Retain the current account photo if it is the one you want recruiters to see. |
| Bio | Full Stack Web Developer since 2013 \| WordPress, React & eCommerce \| AI-Assisted Development \| Building digital products at johnsemblante.com |
| Location | Cebu, Philippines |
| Website | https://johnsemblante.com/ |
| Social links | Start with [LinkedIn](https://www.linkedin.com/in/johnsemblante/), which is listed on the [portfolio contact page](https://johnsemblante.com/contact/). Add the other public accounts from that page if you want them shown here. |
| Status | Open to remote web development roles and collaborations. Set an expiration that reflects your availability. |

On the profile overview, use **Customize your pins**. Lead with [johnsemblante](https://github.com/johnmsemblante/johnsemblante), the public portfolio and venture site. Consider [shopifyclean](https://github.com/johnmsemblante/shopifyclean) as a second pin after adding a description and reviewing the demo. Prioritize maintained, public repositories you have permission to showcase. [Pinning items to your profile](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile)
