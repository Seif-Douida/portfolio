// Preloaded by `npm run links` so Node can load the site's content files outside Next.js:
// an image import becomes a stub object instead of a parse error. The link check never uses it.
for (const ext of ['.jpg', '.jpeg', '.png', '.webp']) {
  require.extensions[ext] = (module, filename) => {
    module.exports = { __esModule: true, default: { src: filename, width: 0, height: 0 } };
  };
}
