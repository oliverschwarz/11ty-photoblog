# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [0.4.1] - 2026-02-11

### Fixed

- RSS feed XML declaration now starts on line 1 (was preceded by empty line, breaking feed parsers)

### Added

- Test for valid XML structure: XML declaration must be the first characters in feed.xml

## [0.4.0] - 2026-02-09

### Changed

- Moved Playwright test suite to self-contained `tests/` directory with its own `package.json`
- Removed `devDependencies` and test scripts from root `package.json` for clean release archives
- Added `.gitattributes` with `export-ignore` rules so Codeberg release downloads exclude development-only files (`.gitignore`, `CLAUDE.md`, `CHANGELOG.md`, `prompts/`, `tests/`)

## [0.3.1] - 2026-02-09

### Added

- Installation walkthrough with step-by-step setup instructions in README
- Upgrading guide with git-based (upstream merge) and manual upgrade paths in README

## [0.3.0] - 2026-02-08

### Added

- RSS icon in top navigation bar with inline SVG (dot + signal arcs), accessible via `aria-label`
- End-to-end test suite with Playwright (126 tests across 10 spec files)
  - Home page, navigation, albums, photo pages, about page
  - RSS/Atom feed validation
  - Dark mode and theme toggle
  - Responsive images (srcset, sizes, WebP, lazy loading)
  - Accessibility (landmarks, alt text, lang, focus styles, aria-hidden)
  - Performance (no external fonts, system stack, deferred scripts)
- `npm test` and `npm run test:e2e` scripts for running the test suite
- Skip-to-content link for keyboard/screen reader accessibility
- `<meta name="color-scheme" content="light dark">` to prevent browser chrome flash
- `{% block head %}` in base layout for page-specific resource loading
- `fetchpriority="high"` and `eager` loading support on the image shortcode
- `.skip-link` CSS with focus-reveal behavior

### Changed

- **Photo page redesigned for minimalism** (Apple HIG-inspired):
  - Breadcrumb navigation replaced with subtle back arrow + album title link
  - Photo counter (`1 / 3`) replaces verbose breadcrumb position
  - EXIF metadata centered, reduced to 11px at 70% opacity (reveals on hover)
  - Footer border removed — generous whitespace only
  - Photo nav links are now borderless text, not boxed buttons
  - Max image height increased from 80vh to 85vh
- `photo-nav.js` loaded only on photo pages instead of globally
- Album dates wrapped in semantic `<time>` elements with `datetime` attributes
- Footer markup simplified — removed unnecessary wrapper `<div>`
- Git workflow updated from custom branch strategy to GitHub Flow
- `scroll-behavior: smooth` wrapped in `prefers-reduced-motion` media query

### Removed

- Body `background-color`/`color` transition (caused theme flash on page load)
- Unused `.photo-grid` legacy CSS section (~25 lines)
- Unused `.grid-2`, `.grid-3`, `.grid-4` utility classes (~25 lines)
- Redundant `.prose em { font-style: italic }` rule

## [0.2.1] - 2026-02-04

### Fixed

- Restore sample-album that was accidentally removed in v0.2.0
- Reset site.json to default placeholder values

## [0.2.0] - 2026-02-04

### Added

- Individual photo pages with dedicated URLs (`/albums/{album-slug}/{photo-slug}/`)
- Photo page layout with full-size image display and breadcrumb navigation
- Previous/next photo navigation with keyboard shortcuts (arrow keys, Escape)
- Photo navigation partial with accessible controls
- `photos` collection in Eleventy for individual photo pagination
- `photoSlug` filter for generating URL-friendly photo slugs
- `getPrevPhoto` and `getNextPhoto` filters for photo navigation
- Photo page CSS styles with responsive design
- Responsive CSS grid gallery with square aspect ratio thumbnails
- Gallery hover effects with subtle zoom
- Touch-friendly gallery for mobile devices
- RSS/Atom feed at `/feed.xml` with recent photos
- Feed autodiscovery link in HTML head
- RSS link in site footer
- About page with placeholder content at `/about/`
- Page layout for prose content
- Prose typography styles for optimal reading
- Documentation for site configuration and default album setting

## [0.1.0] - 2026-01-31

### Added

- Initial project setup with Eleventy 3.x
- Project directory structure:
  - `src/_data/` for global data files
  - `src/_includes/layouts/` for page layouts
  - `src/_includes/partials/` for reusable components
  - `src/assets/css/` for stylesheets
  - `src/photos/` for album subfolders
  - `src/pages/` for static pages
- Core dependencies:
  - @11ty/eleventy for static site generation
  - @11ty/eleventy-img for image optimization
  - @11ty/eleventy-plugin-rss for RSS feed
  - exifr for EXIF data extraction
- Basic Eleventy configuration with Nunjucks templating
- Home page placeholder with light/dark mode CSS
- CLAUDE.md with project conventions and git workflow
- README.md with setup instructions and decision log
- .gitignore for Node.js and Eleventy

[Unreleased]: https://github.com/username/11ty-photoblog/compare/v0.4.1...HEAD
[0.4.1]: https://github.com/username/11ty-photoblog/compare/v0.4.0...v0.4.1
[0.4.0]: https://github.com/username/11ty-photoblog/compare/v0.3.1...v0.4.0
[0.3.1]: https://github.com/username/11ty-photoblog/compare/v0.3.0...v0.3.1
[0.3.0]: https://github.com/username/11ty-photoblog/compare/v0.2.1...v0.3.0
[0.2.1]: https://github.com/username/11ty-photoblog/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/username/11ty-photoblog/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/username/11ty-photoblog/releases/tag/v0.1.0
