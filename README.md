# Zi-Mo Liao's Personal Website

Source for [zimoliao.github.io](https://zimoliao.github.io), an academic website built with Jekyll and based on the [al-folio](https://github.com/alshedivat/al-folio) theme.

## Content

- `_pages/`: primary pages, including About, CV, Publications, Gallery, and Blog
- `_posts/`: blog articles
- `_news/`: dated news entries
- `_bibliography/papers.bib`: publication metadata
- `assets/json/resume.json`: CV data
- `assets/img/` and `assets/video/`: site media
- `_sass/`: shared and page-specific styles

## Local Development

Install the Ruby and Node dependencies, then start Jekyll:

```bash
bundle install
npm ci
bundle exec jekyll serve
```

The site is available at `http://127.0.0.1:4000` by default.

Run the repository checks with:

```bash
npm test
npm run format:check
bundle exec jekyll build
```

## Deployment

Pushes to `main` are built and deployed to the `gh-pages` branch by GitHub Actions.

## Performance

- Store full-size paper figures in `assets/img/publication_preview/` and record their pixel dimensions in `_data/preview_sizes.yml`. Jekyll generates WebP thumbnails. Opening a preview loads the original.
- MathJax loads on pages with math delimiters. Use `math: true` or `math: false` in front matter to override detection.
- Local previews use the fonts checked into `assets/fonts/site/`. Deployment rebuilds the icon subsets from the CSS and splits Chinese text into shared and article-only characters. When the character set changes, the build downloads a pinned Noto Sans SC font and verifies its SHA-256 digest.

To reproduce the production assets locally, install ImageMagick, PurgeCSS, Python FontTools and Brotli, then run

```bash
JEKYLL_ENV=production bundle exec jekyll build
purgecss -c purgecss.config.js
python3 _tools/subset_fonts.py _site
```

The bundled Roboto Latin variable font comes from `@fontsource-variable/roboto@5.3.1`. Font licenses are in `assets/fonts/site/`. The local copy of medium-zoom 1.1.0 is distributed with its [license](assets/js/medium-zoom-LICENSE.txt).

## License

Theme code remains subject to the repository's [MIT license](LICENSE). Unless otherwise stated, site content and original media are copyright Zi-Mo Liao.
