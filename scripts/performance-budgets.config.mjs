export default Object.freeze({
  mainJavaScriptBytes: 310_000,
  totalJavaScriptBytes: 325_000,
  totalCssBytes: 75_000,
  individualFontBytes: 100_000,
  criticalPreloadedFontBytes: 80_000,
  heroImageBytes: 100_000,
  belowFoldImageBytes: 100_000,
  // MINO-04 adds the sixth service to home cards, navigation, footer and related links.
  // Keep the generated route ceiling below 34.5 KB per page.
  generatedHtmlBytesPerPage: 34_500,
  generatedHtmlGzipBytesPerPage: 8_000,
  prohibitedDomains: [
    'fonts.googleapis.com',
    'fonts.gstatic.com',
    'images.unsplash.com',
  ],
});
