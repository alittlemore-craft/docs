# ALittleMore Craft documentation

[Documentation site](https://alittlemore-craft.github.io/docs/)

The English and Russian documentation for Aeroscapes Reimagine is in
[`docs/en/`](docs/en/) and [`docs/ru/`](docs/ru/). Both languages use the same
Astro/Starlight site and are checked together.

The first import comes from
[Aeroscapes Reimagine 1.4.0](https://github.com/ALittleMoron/aeroscapes-reimagine/tree/8767f235f09f5259210ee8dfe8a054b24269593a/docs).
The mod reference uses [the artifact metadata snapshot](metadata/artifacts.json)
from that same commit. Refresh the snapshot from the matching pack revision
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
