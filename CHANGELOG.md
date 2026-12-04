# Changelog

## 1.0.4

- Fix a React hook-order crash on startup introduced in 1.0.3 (`exportDevices`
  `useMemo` placed after the loading early return in `ScreenshotEditor`).

## 1.0.3

- Upgrade Next.js to 16.5.0 to address known security advisories.
- Improve editor rendering performance with `React.memo` on `Sidebar`,
  `SlideThumb`, `Inspector`, and extracted `inspector-typography` /
  `inspector-ideas` modules, plus memoized theme and export device lists.
- Improve export memory efficiency and speed with `willReadFrequently` canvas
  readback and explicit canvas buffer disposal after each rendered slide.
- Harden `/api/translate` with same-origin checks, request size limits,
  10-second timeouts, and bounded concurrency to prevent rate-limiting.
- Add an LRU cap to the client image cache, parallelize project metadata
  scanning, and harden Electron server startup and shutdown.

## 1.0.2

- Update the default App Store export size for iPhone (and CarPlay's iPhone
  slot) to 6.3" (1206×2622 / 2622×1206) and fix the 6.1" preset to 1179×2556
  (2556×1179), keeping 6.9" and 6.5" as secondary options.
- Allow choosing any supported language as the project's base/source language
  both from the toolbar language selector and inside the auto-translation
  dialog (e.g. starting in English and translating to Spanish and the rest of
  the App Store pack).

## 1.0.1

- Fix the Duo device selector opening the landscape deck when choosing the
  portrait iPhone Duo template. It now always opens the portrait deck; use the
  orientation control for landscape.

## 1.0.0

- Connected and isolated screenshot canvases with drag-and-drop captures.
- Official device frames for iPhone, iPad, iPhone Duo, Apple Watch, Apple TV,
  CarPlay, Mac, Android phones and tablets, Google Play feature graphic and the
  App Store universal, header and search-results creatives.
- Apple's required export sizes, with one ZIP per export and a folder per
  support and language.
- Multi-support export: select the decks you have worked on and bundle them in
  one ZIP.
- Automatic translation into the five App Store languages.
- Themes, palettes, gradients, textures, scenes, typography and imported fonts.
- Style Lab, cross-device adaptation, saved looks and image overlays.
- English interface by default, with Spanish available from the toolbar.
- Local project storage, native macOS menus and an in-app welcome guide.
- Signed with a Developer ID certificate and notarized by Apple.
