# Hanyou Zheng Homepage

Source for [Hanyou Zheng's academic homepage](https://zzzhy03.github.io/).
The site is built with Next.js and exported as static files for GitHub Pages.

## Local development

```bash
npm ci
npm run dev
```

Open <http://localhost:3000> after the development server starts.

## Build

```bash
npm run build
```

The static site is generated in `out/`. Pushing to the `main` branch triggers
the GitHub Pages deployment workflow in `.github/workflows/deploy-pages.yml`.

The local `ZHY-Resume/`, `zzzhy03/`, and `local-assets/` directories are not
part of this public repository.

## LEGO-SAM project page

The project is built separately in its private source repository with
`npm run package:public`. Only the cleaned ZIP is attached to a versioned
release of this homepage repository. Do not commit the ZIP or model data.
For each update, upload the new release first, then change `RELEASE_TAG`
and `ZIP_SHA256` in `.github/workflows/deploy-pages.yml`. The workflow
verifies the download before extracting it into the static export.

For a local preview, run `npm run build`, extract the verified ZIP into
`out/` and serve that directory. Both the project and its publication
thumbnails use the `/lego-sam/` path.
