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

1. **Fork or clone the repository** to use it as a starting point for your own photoblog:

   ```bash
   git clone <repository-url>
   cd 11ty-photoblog
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Configure your site** by editing `src/_data/site.json` with your own title, description, author, and base URL.

4. **Replace the sample album** in `src/photos/` with your own photos (see [Adding Photos](#adding-photos) below).

5. **Start the development server**:

   ```bash
   npm start
   ```

The site will be available at `http://localhost:8080`.

### Build for Production

```bash
npm run build
```

The built site will be in the `_site` directory.

### Upgrading

If you forked or cloned the original repository, you can pull in newer versions by merging from upstream:

1. **Add the upstream remote** (only needed once):

   ```bash
   git remote add upstream <original-repository-url>
   ```

2. **Fetch and merge** the latest changes:

   ```bash
   git fetch upstream
   git merge upstream/main
   ```

3. **Install any new or updated dependencies**:

   ```bash
   npm install
   ```

4. **Review the [CHANGELOG](CHANGELOG.md)** for breaking changes or new configuration options that may require updates to your `src/_data/site.json` or templates.

If you encounter merge conflicts in files you have customized (layouts, CSS, configuration), resolve them by keeping your changes where appropriate and adopting upstream fixes or features as needed.

#### Manual Upgrade

If you are not tracking the upstream repository, you can upgrade manually:

1. **Download or clone** the latest release into a temporary directory.
2. **Copy the following framework files** into your project, replacing the existing ones:
   - `eleventy.config.js`
   - `package.json`
   - `src/_includes/` (layouts and partials)
   - `src/assets/css/`
   - `src/index.njk`
3. **Install any new or updated dependencies**:

   ```bash
   npm install
   ```

4. **Review the [CHANGELOG](CHANGELOG.md)** for breaking changes that may require updates to your `src/_data/site.json` or album metadata.

Your content — photos in `src/photos/`, site configuration in `src/_data/site.json`, and custom pages in `src/pages/` — is not affected by this process.

## Adding Photos

### Creating an Album

1. Create a new folder in `src/photos/` with a URL-friendly name:
   ```
   src/photos/trip-to-paris/
   ```

2. Create an `album.json` file in the folder with album metadata:
   ```json
   {
     "title": "Trip to Paris",
     "description": "Photos from my spring visit to Paris",
     "date": "2026-03-15"
   }
   ```

   | Field | Required | Description |
   |-------|----------|-------------|
   | `title` | Yes | Display name for the album |
   | `description` | No | Short description shown on album pages |
   | `date` | Yes | Date for sorting albums (newest first) |

3. Add your photos (JPEG, PNG) to the album folder

The album will be automatically discovered and available at `/albums/trip-to-paris/`.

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
- `loading="lazy"` for lazy loading below the fold (or `loading="eager"` with `fetchpriority="high"` for above-fold images)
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

Site configuration is managed in `src/_data/site.json`:

```json
{
  "title": "Photoblog",
  "description": "A minimalistic photoblog where photos speak for themselves",
  "author": "Photographer",
  "defaultAlbum": "random-photostream",
  "baseUrl": "https://example.com"
}
```

### Configuration Options

| Option | Description |
|--------|-------------|
| `title` | Site title displayed in the header and browser tab |
| `description` | Site description for meta tags and RSS feed |
| `author` | Author name for RSS feed and meta tags |
| `defaultAlbum` | Album slug to display on the home page (see below) |
| `baseUrl` | Base URL for RSS feed links and canonical URLs |

### Setting the Default Album

The `defaultAlbum` option controls which album is displayed on the home page. Set it to the **folder name** of the album under `src/photos/`:

```json
{
  "defaultAlbum": "trip-to-paris"
}
```

This corresponds to the album folder at `src/photos/trip-to-paris/`.

**Behavior:**
- When set: The home page displays a gallery grid of photos from that album
- When not set or invalid: The home page shows a welcome message and links to browse all albums

To change the default album, simply update the `defaultAlbum` value and rebuild the site.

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
├── tests/               # Playwright e2e tests (separate dependencies)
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

### Running Tests

The e2e test suite lives in the `tests/` directory with its own dependencies. To run tests:

```bash
cd tests
npm install
npx playwright install chromium
npm test
```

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
