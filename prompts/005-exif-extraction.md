<objective>
Implement EXIF data extraction using exifr to display camera, lens, and settings (aperture, shutter speed, ISO) with each photo.
</objective>

<context>
Photographers often want to share technical details about how a photo was taken. The photoblog should extract and display minimal, relevant EXIF data:
- Camera make/model
- Lens info
- Aperture (f-stop)
- Shutter speed
- ISO

This data is read from JPEG/image files at build time and made available to templates.
</context>

<research>
Before implementing, read:
- ./eleventy.config.js
- ./src/_includes/partials/photo.njk
- ./CLAUDE.md
- exifr package documentation
</research>

<requirements>
1. Create EXIF extraction utility at `./src/_data/exif.js`:
   - Use exifr to read EXIF from images
   - Export function to get EXIF for a given image path
   - Handle images without EXIF gracefully (return null/empty)
   - Cache results to avoid re-reading during build

2. Extract these EXIF fields:
   - Make (camera manufacturer)
   - Model (camera model)
   - LensModel or LensInfo
   - FNumber (aperture)
   - ExposureTime (shutter speed)
   - ISO

3. Create EXIF formatting helpers in eleventy.config.js:
   - Format aperture: f/2.8
   - Format shutter: 1/250s or 2"
   - Format ISO: ISO 400
   - Combine camera make/model cleanly

4. Create EXIF display partial at `./src/_includes/partials/exif.njk`:
   - Displays formatted EXIF data
   - Gracefully handles missing fields
   - Minimal, clean styling
   - Only shows if EXIF data exists

5. Add EXIF styles to main.css:
   - Small, muted text
   - Horizontal or vertical layout option
   - Consistent with minimal design

6. Integrate with photo partial:
   - Update photo.njk to include EXIF display
   - Pass EXIF data from photo context

7. Update album collection to include EXIF:
   - When building photo list, extract EXIF for each
   - Store with photo metadata for templates
</requirements>

<exifr_example>
```javascript
import exifr from 'exifr';

async function getExif(imagePath) {
  try {
    const exif = await exifr.parse(imagePath, {
      pick: ['Make', 'Model', 'LensModel', 'FNumber', 'ExposureTime', 'ISO']
    });
    return exif;
  } catch (e) {
    return null;
  }
}
```
</exifr_example>

<output>
Create/modify these files:
- `./src/_data/exif.js` - EXIF extraction utility (or integrate into eleventy.config.js)
- `./src/_includes/partials/exif.njk` - EXIF display partial
- `./src/_includes/partials/photo.njk` - Update to include EXIF
- `./eleventy.config.js` - Add EXIF formatting filters
- `./src/assets/css/main.css` - Add EXIF styles
</output>

<verification>
1. Add a photo with EXIF data to sample-album
2. Run `npm run build`
3. Check that EXIF data appears on photo display
4. Test with image that has no EXIF (should not error)
5. Verify formatting is clean and readable
6. Commit changes with descriptive message
</verification>

<git_workflow>
- Work on appropriate feature branch (feature/oliver-*)
- Never push to remote without explicit permission
- Commit with conventional commit style
</git_workflow>
