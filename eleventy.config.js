import fs from "fs";
import path from "path";
import Image from "@11ty/eleventy-img";
import exifr from "exifr";
import pluginRss from "@11ty/eleventy-plugin-rss";

// ============================================
// EXIF Data Cache and Utilities
// ============================================

/**
 * Cache for EXIF data to avoid re-reading during build
 * Key: absolute image path, Value: EXIF data object or null
 */
const exifCache = new Map();

/**
 * EXIF fields to extract from images
 */
const EXIF_FIELDS = ["Make", "Model", "LensModel", "LensInfo", "FNumber", "ExposureTime", "ISO"];

/**
 * Extract EXIF data from an image file
 * Results are cached to avoid re-reading during build
 *
 * @param {string} imagePath - Path to the image file
 * @returns {Promise<Object|null>} EXIF data object or null if not available
 */
async function getExifData(imagePath) {
  // Resolve to absolute path
  let resolvedPath = imagePath;
  if (!path.isAbsolute(imagePath)) {
    if (imagePath.startsWith("./")) {
      resolvedPath = path.join(process.cwd(), imagePath.slice(2));
    } else {
      resolvedPath = path.join(process.cwd(), "src", imagePath);
    }
  }

  // Check cache first
  if (exifCache.has(resolvedPath)) {
    return exifCache.get(resolvedPath);
  }

  // Check if file exists
  if (!fs.existsSync(resolvedPath)) {
    exifCache.set(resolvedPath, null);
    return null;
  }

  try {
    const exif = await exifr.parse(resolvedPath, {
      pick: EXIF_FIELDS
    });

    // Normalize the result
    const result = exif ? {
      make: exif.Make || null,
      model: exif.Model || null,
      lens: exif.LensModel || exif.LensInfo || null,
      aperture: exif.FNumber || null,
      shutterSpeed: exif.ExposureTime || null,
      iso: exif.ISO || null
    } : null;

    exifCache.set(resolvedPath, result);
    return result;
  } catch (error) {
    // Image has no EXIF or couldn't be read
    exifCache.set(resolvedPath, null);
    return null;
  }
}

/**
 * Eleventy configuration for the photoblog
 * @param {import("@11ty/eleventy").UserConfig} eleventyConfig
 */
export default function(eleventyConfig) {
  // ============================================
  // RSS Feed Plugin
  // ============================================

  eleventyConfig.addPlugin(pluginRss);

  // Filter to get current date for feed
  eleventyConfig.addFilter("currentDate", function() {
    return new Date();
  });

  // ============================================
  // Image Optimization Configuration
  // ============================================

  /**
   * Default image widths for responsive images
   * These sizes cover common viewport sizes and device pixel ratios
   */
  const IMAGE_WIDTHS = [400, 800, 1200, 1600];

  /**
   * Default image quality (80-85 is good balance between size and quality)
   */
  const IMAGE_QUALITY = 85;

  /**
   * Async image shortcode for use in templates
   * Generates responsive WebP images with lazy loading
   *
   * @param {string} src - Path to the source image
   * @param {string} alt - Alt text for the image (required for accessibility)
   * @param {string} sizes - Sizes attribute for responsive images (default: "100vw")
   * @returns {Promise<string>} HTML picture element with responsive srcset
   *
   * Usage in templates:
   *   {% image "./src/photos/album/photo.jpg", "Description of the photo" %}
   *   {% image photo.path, photo.alt, "(max-width: 768px) 100vw, 50vw" %}
   */
  eleventyConfig.addAsyncShortcode("image", async function(src, alt, sizes = "100vw", eager = false) {
    // Alt text is required for accessibility
    if (alt === undefined) {
      throw new Error(`Missing alt text for image: ${src}`);
    }

    // Handle missing source gracefully
    if (!src) {
      console.warn("Image shortcode called without source path");
      return "";
    }

    // Resolve the source path - handle both absolute and relative paths
    let resolvedSrc = src;
    if (!path.isAbsolute(src) && !src.startsWith("./")) {
      // If relative path without ./, assume it's relative to src/
      resolvedSrc = path.join(process.cwd(), "src", src);
    } else if (src.startsWith("./")) {
      resolvedSrc = path.join(process.cwd(), src.slice(2));
    }

    // Check if source file exists
    if (!fs.existsSync(resolvedSrc)) {
      console.warn(`Image not found: ${resolvedSrc}`);
      // Return a placeholder or empty string for missing images
      return `<!-- Image not found: ${src} -->`;
    }

    try {
      const metadata = await Image(resolvedSrc, {
        widths: IMAGE_WIDTHS,
        formats: ["webp"],
        outputDir: "./_site/img/",
        urlPath: "/img/",
        // Custom filename format: name-width.format
        filenameFormat: function(id, src, width, format) {
          const name = path.basename(src, path.extname(src));
          return `${name}-${width}.${format}`;
        },
        // Configure image quality
        sharpWebpOptions: {
          quality: IMAGE_QUALITY,
        },
        // Use cache for faster rebuilds
        cacheOptions: {
          duration: "1d",
          directory: ".cache",
          removeUrlQueryParams: false,
        },
      });

      const imageAttributes = {
        alt,
        sizes,
        loading: eager ? "eager" : "lazy",
        decoding: "async",
      };

      if (eager) {
        imageAttributes.fetchpriority = "high";
      }

      return Image.generateHTML(metadata, imageAttributes);
    } catch (error) {
      console.error(`Error processing image ${src}:`, error.message);
      return `<!-- Error processing image: ${src} -->`;
    }
  });

  /**
   * Synchronous image metadata function for use in collections and data files
   * Returns image metadata without generating HTML
   *
   * @param {string} src - Path to the source image
   * @returns {Object|null} Image metadata or null if image not found
   *
   * Usage:
   *   In collections or data files where async is not available
   */
  eleventyConfig.addFilter("getImageMetadata", function(src) {
    if (!src) {
      return null;
    }

    // Resolve the source path
    let resolvedSrc = src;
    if (!path.isAbsolute(src) && !src.startsWith("./")) {
      resolvedSrc = path.join(process.cwd(), "src", src);
    } else if (src.startsWith("./")) {
      resolvedSrc = path.join(process.cwd(), src.slice(2));
    }

    // Check if source file exists
    if (!fs.existsSync(resolvedSrc)) {
      return null;
    }

    // Use statsSync for synchronous access
    try {
      const stats = Image.statsSync(resolvedSrc, {
        widths: IMAGE_WIDTHS,
        formats: ["webp"],
        outputDir: "./_site/img/",
        urlPath: "/img/",
        filenameFormat: function(id, src, width, format) {
          const name = path.basename(src, path.extname(src));
          return `${name}-${width}.${format}`;
        },
      });

      return stats;
    } catch (error) {
      console.warn(`Could not get image stats for ${src}:`, error.message);
      return null;
    }
  });
  // Passthrough copy for static assets
  eleventyConfig.addPassthroughCopy("src/assets");

  // Watch for changes in CSS and JS files
  eleventyConfig.addWatchTarget("src/assets/css/");
  eleventyConfig.addWatchTarget("src/assets/js/");
  eleventyConfig.addWatchTarget("src/photos/");

  // Collection for individual photos (for photo pages)
  // Creates a flat list of all photos with album context for pagination
  eleventyConfig.addCollection("photos", function(collectionApi) {
    const photosDir = path.join(process.cwd(), "src/photos");
    const photos = [];

    if (!fs.existsSync(photosDir)) {
      return photos;
    }

    const entries = fs.readdirSync(photosDir, { withFileTypes: true });
    const photoExtensions = [".jpg", ".jpeg", ".png", ".webp"];

    for (const entry of entries) {
      if (entry.isDirectory()) {
        const albumJsonPath = path.join(photosDir, entry.name, "album.json");

        if (fs.existsSync(albumJsonPath)) {
          try {
            const albumData = JSON.parse(fs.readFileSync(albumJsonPath, "utf8"));
            const albumDir = path.join(photosDir, entry.name);
            const files = fs.readdirSync(albumDir)
              .filter(file => {
                const ext = path.extname(file).toLowerCase();
                return photoExtensions.includes(ext);
              })
              .sort(); // Sort alphabetically for consistent ordering

            const albumSlug = albumData.slug || entry.name;

            files.forEach((file, index) => {
              const filename = file;
              const slug = path.basename(file, path.extname(file)).toLowerCase().replace(/[^a-z0-9]+/g, "-");

              photos.push({
                filename: filename,
                slug: slug,
                path: `./src/photos/${entry.name}/${file}`,
                alt: file.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " "),
                album: albumSlug,
                albumTitle: albumData.title,
                albumFolder: entry.name,
                index: index,
                total: files.length
              });
            });
          } catch (e) {
            console.warn(`Warning: Could not parse album.json in ${entry.name}:`, e.message);
          }
        }
      }
    }

    return photos;
  });

  // Collection for all photo albums
  // Reads album.json files from subfolders in src/photos/
  // Each photo includes its path for EXIF lookup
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

            // Build photo objects with file name and path for EXIF lookup
            const photos = files
              .filter(file => {
                const ext = path.extname(file).toLowerCase();
                return photoExtensions.includes(ext);
              })
              .map(file => ({
                filename: file,
                path: `./src/photos/${entry.name}/${file}`,
                alt: file.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ")
              }));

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

  // Filter to generate a URL-friendly slug from a filename
  eleventyConfig.addFilter("photoSlug", function(filename) {
    if (!filename) {
      return "";
    }
    // Remove extension and convert to lowercase slug
    return path.basename(filename, path.extname(filename))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  });

  // Filter to get previous photo in the same album
  eleventyConfig.addFilter("getPrevPhoto", function(photos, currentPhoto) {
    if (!photos || !currentPhoto) {
      return null;
    }
    const albumPhotos = photos.filter(p => p.album === currentPhoto.album);
    const currentIndex = albumPhotos.findIndex(p => p.slug === currentPhoto.slug);
    if (currentIndex > 0) {
      return albumPhotos[currentIndex - 1];
    }
    return null;
  });

  // Filter to get next photo in the same album
  eleventyConfig.addFilter("getNextPhoto", function(photos, currentPhoto) {
    if (!photos || !currentPhoto) {
      return null;
    }
    const albumPhotos = photos.filter(p => p.album === currentPhoto.album);
    const currentIndex = albumPhotos.findIndex(p => p.slug === currentPhoto.slug);
    if (currentIndex >= 0 && currentIndex < albumPhotos.length - 1) {
      return albumPhotos[currentIndex + 1];
    }
    return null;
  });

  // ============================================
  // EXIF Formatting Filters
  // ============================================

  /**
   * Format aperture value as f-stop
   * @param {number} fNumber - The f-number (e.g., 2.8)
   * @returns {string} Formatted aperture (e.g., "f/2.8")
   */
  eleventyConfig.addFilter("formatAperture", function(fNumber) {
    if (!fNumber) {
      return null;
    }
    // Round to one decimal place if needed
    const rounded = Math.round(fNumber * 10) / 10;
    // Remove trailing .0 for whole numbers
    const formatted = rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(1);
    return `f/${formatted}`;
  });

  /**
   * Format shutter speed as human-readable string
   * @param {number} exposureTime - Shutter speed in seconds (e.g., 0.004 for 1/250s)
   * @returns {string} Formatted shutter speed (e.g., "1/250s" or "2\"")
   */
  eleventyConfig.addFilter("formatShutterSpeed", function(exposureTime) {
    if (!exposureTime) {
      return null;
    }
    if (exposureTime >= 1) {
      // For exposures 1 second or longer, show as whole or decimal seconds
      const formatted = exposureTime % 1 === 0 ? exposureTime.toFixed(0) : exposureTime.toFixed(1);
      return `${formatted}"`;
    } else {
      // For faster shutter speeds, show as fraction
      const denominator = Math.round(1 / exposureTime);
      return `1/${denominator}s`;
    }
  });

  /**
   * Format ISO value
   * @param {number} iso - ISO value (e.g., 400)
   * @returns {string} Formatted ISO (e.g., "ISO 400")
   */
  eleventyConfig.addFilter("formatISO", function(iso) {
    if (!iso) {
      return null;
    }
    return `ISO ${iso}`;
  });

  /**
   * Format camera make and model into a clean string
   * Handles cases where model already includes make
   * @param {string} make - Camera manufacturer (e.g., "Canon")
   * @param {string} model - Camera model (e.g., "Canon EOS R5" or "EOS R5")
   * @returns {string} Formatted camera name (e.g., "Canon EOS R5")
   */
  eleventyConfig.addFilter("formatCamera", function(make, model) {
    if (!make && !model) {
      return null;
    }
    if (!make) {
      return model;
    }
    if (!model) {
      return make;
    }
    // Check if model already starts with make (case-insensitive)
    if (model.toLowerCase().startsWith(make.toLowerCase())) {
      return model;
    }
    return `${make} ${model}`;
  });

  /**
   * Async filter to get EXIF data for an image path
   * Use with await in templates or with the asyncEach plugin
   *
   * @param {string} imagePath - Path to the image
   * @returns {Promise<Object|null>} EXIF data object
   */
  eleventyConfig.addAsyncFilter("getExifData", async function(imagePath) {
    return await getExifData(imagePath);
  });

  /**
   * Pre-build event: Extract EXIF data for all photos
   * This populates the cache before templates are rendered
   */
  eleventyConfig.on("eleventy.before", async () => {
    const photosDir = path.join(process.cwd(), "src/photos");

    if (!fs.existsSync(photosDir)) {
      return;
    }

    const entries = fs.readdirSync(photosDir, { withFileTypes: true });
    const photoExtensions = [".jpg", ".jpeg", ".png", ".webp"];
    const exifPromises = [];

    for (const entry of entries) {
      if (entry.isDirectory()) {
        const albumDir = path.join(photosDir, entry.name);
        const files = fs.readdirSync(albumDir);

        for (const file of files) {
          const ext = path.extname(file).toLowerCase();
          if (photoExtensions.includes(ext)) {
            const photoPath = path.join(albumDir, file);
            exifPromises.push(getExifData(photoPath));
          }
        }
      }
    }

    // Extract EXIF for all photos in parallel
    await Promise.all(exifPromises);
    console.log(`[EXIF] Extracted EXIF data for ${exifPromises.length} photos`);
  });

  /**
   * Synchronous filter to get cached EXIF data
   * Should be used after eleventy.before has run
   *
   * @param {string} imagePath - Path to the image
   * @returns {Object|null} Cached EXIF data or null
   */
  eleventyConfig.addFilter("getCachedExif", function(imagePath) {
    if (!imagePath) {
      return null;
    }

    // Resolve to absolute path
    let resolvedPath = imagePath;
    if (!path.isAbsolute(imagePath)) {
      if (imagePath.startsWith("./")) {
        resolvedPath = path.join(process.cwd(), imagePath.slice(2));
      } else {
        resolvedPath = path.join(process.cwd(), "src", imagePath);
      }
    }

    return exifCache.get(resolvedPath) || null;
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
