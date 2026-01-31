<objective>
Create individual photo pages where each photo has its own URL with full-size view, EXIF details, and navigation to previous/next photos in the album.
</objective>

<context>
Each photo in an album should have its own dedicated page for:
- Direct linking/sharing
- Full-size image viewing
- Complete EXIF information
- SEO benefits
- Navigation within album context

URL structure: /albums/{album-slug}/{photo-filename}/
</context>

<research>
Before implementing, read:
- ./eleventy.config.js
- ./src/album.njk
- ./src/_includes/partials/photo.njk
- ./src/_includes/partials/exif.njk
- ./CLAUDE.md
</research>

<requirements>
1. Create photo collection in eleventy.config.js:
   - Scan album folders for image files (jpg, jpeg, png)
   - Extract metadata: filename, album, path, EXIF
   - Create photo objects with all needed data
   - Sort photos within albums (by filename or EXIF date)

2. Create photo page template at `./src/photo.njk`:
   - Uses pagination over photo collection
   - Permalink: albums/{{ photo.album }}/{{ photo.slug }}/
   - Full layout with base template
   - Large image display (optimized)
   - Complete EXIF information
   - Photo title/caption if available
   - Album context (link back to album)

3. Create photo navigation partial at `./src/_includes/partials/photo-nav.njk`:
   - Previous photo link (if exists)
   - Next photo link (if exists)
   - Back to album link
   - Keyboard navigation hint (arrow keys)

4. Add keyboard navigation script:
   - Left arrow: previous photo
   - Right arrow: next photo
   - Escape: back to album
   - Add to theme.js or create separate file

5. Create photo page layout at `./src/_includes/layouts/photo.njk`:
   - Extends base layout
   - Optimized for single photo viewing
   - Minimal distractions
   - Large image container

6. Update album template:
   - Photo thumbnails link to individual photo pages
   - Photo count display

7. Add photo page styles to main.css:
   - Full-width image container
   - Navigation styling
   - EXIF section on photo page
   - Responsive considerations
</requirements>

<pagination_example>
```njk
---
pagination:
  data: collections.photos
  size: 1
  alias: photo
permalink: "albums/{{ photo.album }}/{{ photo.slug }}/"
---
```
</pagination_example>

<output>
Create/modify these files:
- `./eleventy.config.js` - Add photos collection
- `./src/photo.njk` - Photo page template
- `./src/_includes/layouts/photo.njk` - Photo page layout
- `./src/_includes/partials/photo-nav.njk` - Photo navigation
- `./src/assets/js/photo-nav.js` - Keyboard navigation (or add to theme.js)
- `./src/album.njk` - Update to link to photo pages
- `./src/assets/css/main.css` - Add photo page styles
</output>

<verification>
1. Ensure sample album has at least 2-3 photos
2. Run `npm run build`
3. Check individual photo pages are generated
4. Verify previous/next navigation works
5. Test keyboard navigation
6. Verify EXIF displays correctly
7. Check album links to photo pages
8. Commit changes with descriptive message
</verification>

<git_workflow>
- Work on appropriate feature branch (feature/oliver-*)
- Never push to remote without explicit permission
- Commit with conventional commit style
</git_workflow>
