# Sample Album

This is a sample album directory. To add photos:

1. Place your image files (JPG, PNG, WebP) in this folder
2. Update `album.json` with your album details:
   - `title`: Display name for the album
   - `description`: Brief description of the album
   - `date`: Album date (YYYY-MM-DD format) used for sorting
   - `slug`: URL-friendly name (should match folder name)

## Creating New Albums

To create a new album:

1. Create a new folder under `src/photos/` (e.g., `src/photos/my-trip/`)
2. Add an `album.json` file with the required metadata
3. Add your photos to the folder
4. The album will automatically appear in the albums listing

## Supported Image Formats

- JPEG (.jpg, .jpeg)
- PNG (.png)
- WebP (.webp)

Images will be automatically processed and optimized during build.
