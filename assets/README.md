# Editorial asset provenance

The nine production plates in `assets/source/` are original SVG illustrations created inside this repository for the MoodBoard prototype. They do not copy a news photograph, logo, or third-party artwork.

`assets/manifest.json` records ownership, reuse restriction, attribution, alt text, topic/story relationship, and every responsive derivative path. `npm run build:images` produces WebP and AVIF files at 640 × 480 and 1280 × 960 in `public/assets/editorial/`, plus four PWA icons derived from the original AI plate in `public/icons/`.

The screenshots in `Inspiration Assets/` were supplied as visual research. They contain third-party magazine and platform imagery, have no verified reuse licence, and are intentionally excluded from production output.
