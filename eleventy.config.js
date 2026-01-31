import fs from "fs";
import path from "path";

/**
 * Eleventy configuration for the photoblog
 * @param {import("@11ty/eleventy").UserConfig} eleventyConfig
 */
export default function(eleventyConfig) {
  // Passthrough copy for static assets
  eleventyConfig.addPassthroughCopy("src/assets");

  // Watch for changes in CSS and JS files
  eleventyConfig.addWatchTarget("src/assets/css/");
  eleventyConfig.addWatchTarget("src/assets/js/");
  eleventyConfig.addWatchTarget("src/photos/");

  // Collection for all photo albums
  // Reads album.json files from subfolders in src/photos/
  eleventyConfig.addCollection("albums", function(collectionApi) {
    const photosDir = path.join(process.cwd(), "src/photos");
    const albums = [];

    // Check if photos directory exists
    if (!fs.existsSync(photosDir)) {
      return albums;
    }

    // Read all subdirectories in src/photos/
    const entries = fs.readdirSync(photosDir, { withFileTypes: true });

    for (const entry of entries) {
      if (entry.isDirectory()) {
        const albumJsonPath = path.join(photosDir, entry.name, "album.json");

        // Check if album.json exists in this folder
        if (fs.existsSync(albumJsonPath)) {
          try {
            const albumData = JSON.parse(fs.readFileSync(albumJsonPath, "utf8"));

            // Get list of photo files in the album folder
            const albumDir = path.join(photosDir, entry.name);
            const files = fs.readdirSync(albumDir);
            const photoExtensions = [".jpg", ".jpeg", ".png", ".webp"];
            const photos = files.filter(file => {
              const ext = path.extname(file).toLowerCase();
              return photoExtensions.includes(ext);
            });

            albums.push({
              ...albumData,
              slug: albumData.slug || entry.name,
              folderName: entry.name,
              photoCount: photos.length,
              photos: photos
            });
          } catch (e) {
            console.warn(`Warning: Could not parse album.json in ${entry.name}:`, e.message);
          }
        }
      }
    }

    // Sort albums by date (newest first)
    albums.sort((a, b) => {
      const dateA = new Date(a.date || "1970-01-01");
      const dateB = new Date(b.date || "1970-01-01");
      return dateB - dateA;
    });

    return albums;
  });

  // Filter to get the default album from site config
  eleventyConfig.addFilter("getDefaultAlbum", function(albums, defaultSlug) {
    if (!defaultSlug || !albums || albums.length === 0) {
      return null;
    }
    return albums.find(album => album.slug === defaultSlug) || null;
  });

  // Filter to get an album by slug
  eleventyConfig.addFilter("getAlbumBySlug", function(albums, slug) {
    if (!slug || !albums) {
      return null;
    }
    return albums.find(album => album.slug === slug) || null;
  });

  return {
    // Set directories
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      layouts: "_includes/layouts",
      data: "_data"
    },

    // Use Nunjucks as the default template engine
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
}
