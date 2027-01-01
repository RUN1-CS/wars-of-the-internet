# Contributing

Contributions are made through pull requests. If you want to add a topic, improve an existing war, or correct information, create a branch, make your changes, and open a pull request.

## Add a new topic

1. Create a Markdown file in `wiki/`, using a short lowercase filename with hyphens, such as `video-codec-wars.md`.
2. Add frontmatter at the top of the file:

   ```markdown
   ---
   title: Video Codec Wars
   category: Media & Formats
   factions: H.264, AV1, VP9, HEVC, and others
   related: [browser-wars, content-format-wars]
   ---
   ```

3. Write the page with a short introduction, competing factions, important turning points, outcomes, and related pages.
4. Add the topic to `wiki/index.md`.
5. Add links from related pages so readers can move between subjects.
6. Build the wiki locally:

   ```sh
   pnpm install
   pnpm build
   ```

7. Open a pull request with a short description of the topic and why it belongs in the wiki.

## Wiki links

Use wiki-style links to connect pages:

```markdown
[[browser-wars|Browser Wars]]
[[index|Back to Wiki Index]]
```

The target is the page filename without `.md`. The build script reports missing links as broken links.

## Editing existing topics

Keep pages factual, neutral, and readable. Explain both sides of a conflict where appropriate, and describe outcomes without claiming that one side permanently won.

For corrections, include the source or reason for the correction in the pull request description when possible.

## Pull request expectations

- Keep each pull request focused on one topic or correction.
- Do not include generated `dist/` files.
- Run `pnpm build` before opening the pull request.
- Describe what changed and why.
