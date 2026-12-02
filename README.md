# Amanda Zhou — Research portfolio

An English portfolio with three draft essays and original explanatory diagrams. The draft essays are editorial adaptations for review, not research reports. Confirm the copy and any material you choose to disclose before public release.

## Preview locally

With Node.js 24, run `npm ci` and `npm run dev`. To verify the production build run `npm run build`.

## Publish on GitHub Pages

1. Use your personal GitHub account. Create a repository named `USERNAME.github.io` for the shortest address, or use a project repository such as `research-portfolio`.
2. Add the contents of this directory, including `.github`, to the repository's `main` branch. Use a public repository for free GitHub Pages hosting.
3. In **Settings → Pages → Build and deployment**, choose **GitHub Actions**. If the first run failed before Pages was configured, rerun the workflow under **Actions**.
4. Use the URL reported by **Deploy research portfolio**. The workflow supplies the correct path for either repository type.

## Add a new piece

Copy an example in `src/content/essays/` and update its front matter. The filename sets the article URL. Keep the filename when editing a published essay so links keep working. To add your actual LinkedIn URL or a contact address, edit the About section in `src/pages/index.astro`. No unverified contact information is included.

The current illustrations are explanatory, not measured data. To add your own blog images, keep each image with its article and reference it from Markdown using a relative path. When moving drafts from Obsidian, convert `![[...]]` to standard Markdown image links and copy only the selected attachments.
