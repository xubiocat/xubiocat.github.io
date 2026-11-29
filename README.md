# Xu Biocatalysis Lab

[Visit the website](https://xubiocat.com). This site uses the [Greene Lab Website Template](https://greene-lab.gitbook.io/lab-website-template-docs) under the [BSD 3-Clause licence](LICENSE.md).

## Local editing

To preview empty member slots, set `show_member_placeholders: true` in `people/index.md` and run the Jekyll development preview. Production builds always hide these slots. To add real group members, copy `_members/member-template.md`.

Add reviewed publication records to `_data/sources.yaml`. Use `publication_group: lab` only for independent lab work. The Publications page reads this curated file. The **Refresh publication citations** workflow runs weekly and can also be run manually on `main`. A successful refresh that changes the generated data proposes a pull request for `_data/citations.yaml` on the reserved `automation/citations` branch. Review and merge that pull request to trigger a normal Pages deployment. On a failed refresh, the last verified citation file remains available and site builds can still run.

## Browser assets

The site serves its fonts, icons, and scripts from `assets/third-party/`. The versioned folders contain files from these exact npm packages, with the upstream licence alongside each package:

| Package | Version | Files used |
| --- | --- | --- |
| `@fontsource/barlow` | 5.3.0 | WOFF2 and CSS for the existing weights and styles |
| `@fontsource-variable/roboto-mono` | 5.3.0 | Normal and italic variable WOFF2 and CSS |
| `@fortawesome/fontawesome-free` | 6.7.0 | CSS and the webfonts it references |
| `@popperjs/core` | 2.11.8 | Minified UMD script |
| `tippy.js` | 6.3.7 | Minified UMD script and CSS |
| `mark.js` | 8.11.1 | Minified browser script |

Jekyll builds the local search index from the rendered text of pages in the navigation menu. No JavaScript package install or separate search service is needed for the build.

## GitHub Pages migration

1. Before merging the migration, record the currently successful Pages deployment and the current `gh-pages` commit. Keep the branch and its contents for rollback. Open the migration pull request and wait for **Build Jekyll site** to pass. This check builds the site without publishing it.
2. In the repository, go to **Settings → Actions → General**. Keep Actions enabled and select **Read repository contents and packages permissions** under **Workflow permissions**, if the option is available. Leave fork workflows subject to maintainer approval and leave any write-token or secret sharing options for forks disabled. Enable **Allow GitHub Actions to create and approve pull requests** for automated citation PR creation. The workflow opens PRs and does not approve them. If organisation policy blocks this setting, leave it disabled and use the **verified-citations** artifact from a successful refresh to submit a normal pull request manually.
3. If the organisation restricts which actions may run, go to **Organisation Settings → Actions → General**. Allow GitHub-authored actions, plus the pinned `ruby/setup-ruby` and `peter-evans/create-pull-request` actions for this repository. Preserve any existing organisation-wide restrictions that other repositories rely on. No citation API secret is needed for the current DOI-only source list.
4. In **Repository Settings → Environments**, open or create **github-pages**. Under **Deployment branches and tags**, choose **Selected branches and tags**, then add a **Branch** rule for exactly `main`. Remove any broad branch or tag rules on this environment. If a suitable reviewer is available, configure a required reviewer for the first deployment or for ongoing releases. Protect `main` with a branch ruleset that requires pull requests, blocks force pushes and deletions, and requires the Jekyll build once GitHub has recorded the check. Choose review requirements appropriate to the number of maintainers.
5. When ready to cut over, go to **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**, then merge the reviewed migration pull request. The push to `main` runs **Build and deploy website**. If a deployment waits for review, an authorised reviewer can approve it in Actions. If a new run is needed after the settings change, go to **Actions → Build and deploy website → Run workflow**, select `main`, and run it.
6. Confirm that the deployment job succeeded and that the live home page, all six secondary pages, sitemap, favicon, and PI portrait load over HTTPS. Keep the old `gh-pages` branch until the new deployment has been verified. When a citation PR needs CI approval, a maintainer can select **Approve workflows to run** on the PR before merging it.

## Initial release commit

Include the reviewed changes to the seven pages and News post, the Jekyll templates and styles, the publication search and data, the reusable member template, the two workflows and citation scripts, and the repository configuration and documentation. Include the tracked deletions of the obsolete workflows, template pages, posts, profiles, assets, sample data, and citation cache. The tracked cache deletion makes the existing ignore rule effective for future regenerations.

Add the website assets `images/lab-logo.png`, `images/lab-share.png`, `images/join-us-banner.jpg`, `images/guangcai-xu-portrait.jpg`, and `images/person-placeholder.svg`. Keep the original portrait, the unused scientific banner, generated site output, and local caches out of the release commit. Verify the staged diff before committing.

## Rollback

For a content regression after a successful migration, revert the offending change through a reviewed pull request on `main`, then let the Pages workflow deploy the revert.

To restore the previous branch-based site after a migration failure, verify that `gh-pages` still points to the recorded rollback commit. In **Settings → Environments → github-pages**, temporarily allow the `gh-pages` branch if the environment still requires `main`. In **Settings → Pages → Build and deployment → Source**, choose **Deploy from a branch**, select **gh-pages** and **/(root)**, and save. Watch the branch-based Pages run and verify the previous site. Keep the reviewed source commits on `main` while diagnosing the issue. When ready to retry, restrict the environment to `main` again, switch the Pages source back to **GitHub Actions**, and manually run **Build and deploy website** on `main`.
