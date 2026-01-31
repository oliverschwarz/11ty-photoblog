# 11ty Photoblog

A minimalistic photoblog built with [Eleventy](https://www.11ty.dev/) - designed to let photos speak for themselves.

## Features

- **Fast loading**: System fonts, optimized WebP images, minimal CSS
- **Accessible**: Semantic HTML, proper alt text, keyboard navigation
- **Light & Dark mode**: Automatic theme switching based on system preference
- **Album organization**: Group photos into albums with individual pages
- **EXIF display**: Show camera, lens, aperture, shutter speed, and ISO
- **RSS feed**: Subscribe to new photo updates
- **Static hosting ready**: Deploy to Netlify, Vercel, GitHub Pages, or any static host

## Quick Start

### Prerequisites

- Node.js 18.x or higher
- npm

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd 11ty-photoblog

# Install dependencies
npm install

# Start development server
npm start
```

The site will be available at `http://localhost:8080`.

### Build for Production

```bash
npm run build
```

The built site will be in the `_site` directory.

## Adding Photos

### Creating an Album

1. Create a new folder in `src/photos/` with a descriptive name:
   ```
   src/photos/trip-to-paris/
   ```

2. Add your photos (JPEG, PNG) to the album folder

3. Create an album data file (implementation coming in future version)

### Photo Requirements

- Supported formats: JPEG, PNG
- Photos will be automatically converted to WebP
- EXIF data will be extracted and displayed if available

## Image Optimization

The photoblog uses [@11ty/eleventy-img](https://www.11ty.dev/docs/plugins/image/) for automatic image optimization.

### How It Works

1. **Input formats**: JPEG (.jpg, .jpeg), PNG (.png)
2. **Output format**: WebP (optimized for web delivery)
3. **Responsive sizes**: Images are generated in multiple widths (400, 800, 1200, 1600 pixels)
4. **Quality**: 85% quality setting for optimal balance between file size and visual quality

### Responsive Images

The image shortcode generates a `<picture>` element with:
- Multiple `srcset` entries for different viewport sizes
- `sizes` attribute for responsive behavior
- `loading="lazy"` for lazy loading below the fold
- `decoding="async"` for non-blocking image decode

### Usage in Templates

```nunjucks
{# Basic usage #}
{% image "./src/photos/album/photo.jpg", "A beautiful sunset" %}

{# With custom sizes attribute #}
{% image "./src/photos/album/photo.jpg", "A beautiful sunset", "(max-width: 768px) 100vw, 50vw" %}

{# Using the photo partial #}
{% set photo = { path: "./src/photos/album/photo.jpg", alt: "Description", caption: "Optional caption" } %}
{% include "partials/photo.njk" %}
```

### Performance Benefits

- **Smaller file sizes**: WebP typically provides 25-35% smaller files than JPEG
- **Responsive delivery**: Browsers download appropriately sized images
- **Lazy loading**: Images below the fold load on demand
- **Caching**: Processed images are cached for faster rebuilds

## Configuration

Configuration options will be available in `src/_data/site.json` (coming in future version).

Planned options:
- Site title and description
- Default album selection
- Number of photos per page
- EXIF fields to display

## Project Structure

```
├── src/
│   ├── _data/           # Global data files
│   ├── _includes/
│   │   ├── layouts/     # Page layouts
│   │   └── partials/    # Reusable components
│   ├── assets/
│   │   └── css/         # Stylesheets
│   ├── photos/          # Album folders with photos
│   ├── pages/           # Static pages (about, etc.)
│   └── index.njk        # Home page
├── _site/               # Built output (git-ignored)
├── eleventy.config.js   # Eleventy configuration
├── package.json         # Dependencies and scripts
├── CLAUDE.md            # AI assistant conventions
├── CHANGELOG.md         # Version history
└── README.md            # This file
```

## Commands

| Command | Description |
|---------|-------------|
| `npm start` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run clean` | Remove built files |

## Design Philosophy

- **Monochrome palette**: Black, white, and grays only - photos provide the color
- **System fonts**: No external font loading for fast performance
- **Minimal UI**: Navigation and chrome stay out of the way
- **Photo-first**: Large images, clean presentation

## Decision Log

This section documents key architectural decisions made during development.

### 2026-01-31: Initial Setup

**Decision**: Use Eleventy 3.x with ESM configuration

**Context**: Starting a new photoblog project with focus on simplicity and performance.

**Reasoning**:
- Eleventy 3.x supports ESM natively (`eleventy.config.js` with export default)
- Modern JavaScript patterns without transpilation
- Better compatibility with latest npm packages

**Consequences**:
- Requires Node.js 18+ (enforced in package.json engines)
- Configuration uses `export default` syntax

---

**Decision**: WebP-only image format

**Context**: Need to optimize images for web delivery.

**Reasoning**:
- WebP has excellent compression and quality
- Supported by all modern browsers (95%+ global support)
- Simplifies image pipeline (no need for fallback formats)

**Consequences**:
- Very old browsers won't display images
- Acceptable trade-off for a personal photoblog

---

**Decision**: System font stack

**Context**: Choosing typography approach.

**Reasoning**:
- Zero external font requests = faster loading
- Native look on each platform
- Fonts are already cached by the OS

**Consequences**:
- Less typographic control
- Slightly different appearance across platforms
- Acceptable for a photo-focused site

## Contributing

This is a personal photoblog project. If you'd like to use it as a starting point for your own photoblog, feel free to fork it.

## License

MIT
