<objective>
Implement the album system with subfolder-based organization, collection logic, and configuration for selecting the default album to display on the home page.
</objective>

<context>
The photoblog organizes photos into albums, where each album is a subfolder under src/photos/.
Example structure:
```
src/photos/
├── trip-to-paris/
│   ├── album.json (album metadata)
│   ├── photo1.jpg
│   └── photo2.jpg
├── street-photography/
│   ├── album.json
│   └── photo1.jpg
```

The home page should display the configured default album. Users should be able to browse all albums.
</context>

<research>
Before implementing, read:
- ./eleventy.config.js
- ./src/_includes/layouts/base.njk
- ./CLAUDE.md
</research>

<requirements>
1. Create site configuration at `./src/_data/site.json`:
   - Site title
   - Site description
   - Author name
   - Default album slug (e.g., "street-photography")
   - Base URL for production

2. Create a sample album structure:
   - `./src/photos/sample-album/album.json` with:
     - title: Album display name
     - description: Album description
     - date: Album date (for sorting)
     - slug: URL-friendly name
   - Add a placeholder note about adding photos

3. Update eleventy.config.js to create collections:
   - `albums` collection: reads all album.json files, sorted by date
   - Helper to get photos for an album (will be used later)
   - Filter to get default album from config

4. Create albums listing page at `./src/albums.njk`:
   - Uses base layout
   - Lists all albums with title, description, photo count
   - Links to individual album pages

5. Create album page template at `./src/album.njk`:
   - Uses pagination to generate page per album
   - Displays album title and description
   - Placeholder for photo grid (will be implemented later)

6. Update `./src/index.njk`:
   - Display the default album (from site.json config)
   - Or show welcome message if no default configured

7. Add album styles to main.css:
   - Album card styling for listings
   - Album header styling
</requirements>

<implementation_notes>
For reading album.json files, use 11ty's data cascade or a custom collection.
The album.json approach allows metadata to live alongside photos.

Pagination for album pages:
```njk
---
pagination:
  data: collections.albums
  size: 1
  alias: album
permalink: "albums/{{ album.slug }}/"
---
```
</implementation_notes>

<output>
Create/modify these files:
- `./src/_data/site.json` - Site configuration with default album
- `./src/photos/sample-album/album.json` - Sample album metadata
- `./src/photos/sample-album/README.md` - Instructions for adding photos
- `./src/albums.njk` - Albums listing page
- `./src/album.njk` - Individual album template
- `./src/index.njk` - Update to show default album
- `./eleventy.config.js` - Add album collections
- `./src/assets/css/main.css` - Add album styles
</output>

<verification>
1. Run `npm run build` - should complete without errors
2. Check _site/albums/index.html exists with album listing
3. Check _site/albums/sample-album/index.html exists
4. Verify home page references default album
5. Commit changes with descriptive message
</verification>

<git_workflow>
- Work on appropriate feature branch (feature/oliver-*)
- Never push to remote without explicit permission
- Commit with conventional commit style
</git_workflow>
