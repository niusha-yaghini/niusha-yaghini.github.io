# Niusha Yaghini’s portfolio

[Visit the portfolio](https://niusha-yaghini.github.io/portfolio/)

The previous version was hosted on Cloudflare Pages. The site has moved to GitHub Pages.

## Work locally

Use Node.js 26.15.1 and npm. Check out the source branch and run these commands from the project root.

    npm ci
    npm run dev

Open http://localhost:3000/portfolio/. Edit the pages in src/app, project descriptions in src/content and profile data in src/data. Put public assets in public. Include the /portfolio prefix for direct asset URLs. Next.js adds it automatically to Link routes.

## Verify and publish

    npm run build
    npm run preview

Open http://127.0.0.1:4189/portfolio/ to inspect the exported site. The build normalizes Windows export filenames and checks links, the resume, canonical URLs and preview metadata. Stop the preview with Ctrl+C.

Review your changes, stage the files you want to publish, commit them and push to source.

    git status
    git add src public
    git diff --cached
    git commit -m "Update portfolio"
    git push origin source

[GitHub Actions](https://github.com/niusha-yaghini/portfolio/actions/workflows/pages.yml) builds the locked dependencies and deploys out to GitHub Pages after a successful build. Keep generated files out of Git. The main branch preserves the previous static export for rollback.
