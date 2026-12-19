# Documentation site

Public Markdown/MDX lives in `docs/en/` and `docs/ru/`. This project builds both
languages with Astro and Starlight. The content collection contains the public
player documentation.

Use Node 26.13.0 and npm 12.2.2, pinned in `.node-version` and `package.json`.
Select that runtime in your environment before running the commands below.

From the repository root:

```sh
tools/ci/docs-sync.sh
npm --prefix tools/docs run check
npm --prefix tools/docs run preview
```

The check runs Prettier, Astro and TypeScript diagnostics, validation tests and the
static build, including local routes and anchors. Use `npm --prefix tools/docs run build`
to rebuild `tools/docs/dist/`. Dependency versions and integrity hashes are locked
in `package-lock.json`.

Each public page has a counterpart at the same relative path in the other
language. Required `status` is `available`, `partial` or `planned`, matching the
pair; partial/planned pages show a notice. Structural checks cannot establish
meaning: review both versions together. Use relative trailing-slash site routes
for internal links. The default project prefix is `/docs/`.
`DOCS_SITE` and `DOCS_BASE` set the deployment origin and prefix.

The site root opens language selection, and the `projects/` page in each
language is the project catalog. The site title links to the catalog in
the current language. Add a project to both catalogs and to the sidebar
in `astro.config.mjs`.

Use `mods/<project>/` for new mod guides and `modpacks/<project>/` for new
pack guides underneath each language. Put player instructions, configuration,
and integration reference in the relevant project section. Aeroscapes
Reimagine uses its published language-root routes, including the pack
homepage, installation, and release notes.

In Aeroscapes, every gameplay direction has a collapsible sidebar group
with an Overview entry, including directions that have only that page. The single
`experience/systems` page above them maps the connections between directions. World generation
lives under `experience/world/`; the Releases group contains the release guide,
changelog and installation. Compatibility, inventory and credits remain separate
references. Keep paired pages consistent in facts,
implementation status and practical instructions; use natural wording in each language.

Diagrams are Mermaid `flowchart TB` blocks in ordinary fenced code, so GitHub
shows them in the repository and `astro-mermaid` renders them on the site in the
browser. Paired pages keep identical node IDs and arrows; only quoted node and
arrow labels differ, and the content loader rejects a structural mismatch. Use
solid arrows for working connections and dashed arrows (`-.->`) for planned ones.

`src/styles/custom.css` owns the site palette, typography and page styling.
The selected Night Sky and Gold palette uses slate-blue surfaces and warm gold
accents, with a matching light variant. Both use Starlight's existing theme
selectors, preserving the automatic mode and the reader's manual theme choice.
The Aeroscapes homepages use Starlight's text hero and link cards with the
selected Mysterious Islands title cover from `src/components/PackCover.astro`.
The project README uses the same full-size cover.
Its editable source, font provenance and manual rendering commands live in
[`src/assets/branding/README.md`](src/assets/branding/README.md). Prebuilt WebP files
are served directly, so the website build needs no fonts or image-rendering CLI.
The gallery and subject pages share `src/components/Screenshot.astro`;
`src/screenshots.ts` collects paired alternative text and captions, including
[`src/sky-fauna-screenshots.ts`](src/sky-fauna-screenshots.ts). The component
serves a thumbnail and a full-size image with `srcset` and links to the full image.
For pack screenshots, see the [source hashes and conversion settings](src/assets/screenshots/README.md).

The Sky Fauna and Evasion galleries use the project's in-game captures in
`src/assets/sky-fauna/` and `src/assets/evasion/`. The full-size JPEG and PNG
files are the originals. To regenerate a preview with ImageMagick, run
`magick INPUT -colorspace sRGB -resize 640x -strip -quality 78 -define webp:method=6 thumbnails/NAME.webp`
in the corresponding directory. Keep the input basename.
Add screenshots beside the subject they explain; establish reuse permission,
retain required attribution, and provide alternative text and captions in both
languages. Label illustrations separately from pack screenshots.

`reference/mods.mdx` reads the imported pinned artifact metadata. Update the snapshot
from the matching pack revision when updating the reference. The paired changelogs
and installation guides live with the public pages.

The [Pages workflow](../../.github/workflows/pages.yml) deploys successful builds
from `main` using GitHub Actions as the Pages source. The site carries
`noindex, nofollow`. Local builds and previews use the same `/docs/` base.

Framework references: [Astro collections](https://docs.astro.build/en/guides/content-collections/),
[Starlight locales](https://starlight.astro.build/guides/i18n/),
[GitHub Pages deployment](https://docs.astro.build/en/guides/deploy/github/).
