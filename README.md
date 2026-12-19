# alittlemore.craft documentation

[Documentation site](https://alittlemore-craft.github.io/docs/)

This Astro/Starlight site publishes the English and Russian guides for
alittlemore.craft mods and modpacks.

- **A Little More: Endurance.** [English](docs/en/mods/endurance/) · [Русский](docs/ru/mods/endurance/)
- **A Little More: Evasion.** [English](docs/en/mods/smoke-screens/) · [Русский](docs/ru/mods/smoke-screens/)
- **A Little More: Held Models.** [English](docs/en/mods/held-models/) · [Русский](docs/ru/mods/held-models/)
- **A Little More: Sky Fauna.** [English](docs/en/mods/sky-fauna/) · [Русский](docs/ru/mods/sky-fauna/)
- **Aeroscapes Reimagine.** [English](docs/en/) · [Русский](docs/ru/)

The localized [English](docs/en/projects.mdx) and [Russian](docs/ru/projects.mdx)
catalogs link to each project's guide. Both languages are checked together.

The [AI and authorship manifesto](docs/en/ai-manifesto.md) is shared across
alittlemore.craft projects. [Русский](docs/ru/ai-manifesto.md)

The Endurance guides and examples retain the project's
[GPL-3.0-or-later license](tools/docs/public/licenses/GPL-3.0.txt).

The first Aeroscapes import comes from
[Aeroscapes Reimagine 1.4.0](https://github.com/ALittleMoron/aeroscapes-reimagine/tree/8767f235f09f5259210ee8dfe8a054b24269593a/docs).
The mod reference uses [the artifact metadata snapshot](metadata/artifacts.json)
from Aeroscapes Reimagine 1.5.0. Refresh the snapshot from the matching pack revision
when changing the version covered by the reference.

Use the Node and npm versions pinned in `tools/docs/.node-version` and
`tools/docs/package.json`. From the repository root:

```sh
tools/ci/docs-sync.sh
npm --prefix tools/docs run check
npm --prefix tools/docs run dev
```

The [Pages workflow](.github/workflows/pages.yml) checks pull requests and
publishes successful builds from `main`. It uses the repository's GitHub
Actions Pages source and deploys under `/docs/`. The documentation workflow
uses neither the pack build nor the pack's release credentials.
