# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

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

[Unreleased]: https://github.com/username/11ty-photoblog/compare/v0.2.1...HEAD
[0.2.1]: https://github.com/username/11ty-photoblog/compare/v0.2.0...v0.2.1
[0.2.0]: https://github.com/username/11ty-photoblog/compare/v0.1.0...v0.2.0
[0.1.0]: https://github.com/username/11ty-photoblog/releases/tag/v0.1.0
