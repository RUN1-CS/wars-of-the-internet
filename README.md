# Wars of the Internet Wiki

Wars of the Internet is a community wiki about technical, standards, licensing, and platform conflicts that shaped the internet.

The wiki is written in Markdown under `wiki/`. The build script converts those pages into static HTML in `dist/`.

## View the wiki

The repository uses GitHub Actions to build the wiki and deploy it to GitHub Pages.

## Build locally

```sh
pnpm install
pnpm build
```

The generated site appears in `dist/`.

## Add a topic

Community contributions are welcome. Add a new Markdown page under `wiki/`, link it from the index and related pages, then submit a pull request.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the page format and contribution steps.
