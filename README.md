# Smart File Toolkit

A browser-based toolkit for everyday image and PDF tasks. Files are processed on your device; the app does not upload documents or require an account, API key, or paid service.

**Live app:** [harsh1642.github.io/smart-file-toolkit](https://harsh1642.github.io/smart-file-toolkit/)

## Features

- **Images:** resize, compress to a target size, convert JPG/PNG/WebP, crop, rotate, flip, convert to grayscale, and inspect file details.
- **PDFs:** merge, split, extract or delete pages, rotate and resize pages, add watermarks and page numbers, edit metadata, and convert to or from images.
- **Utilities:** create ZIP files, inspect file size and type, check PDF page counts, save favorite tools, view recent tools, and use dark mode.
- **Progress and previews:** review selected files, follow local processing progress, preview image inputs and outputs, and download results.
- **Offline app shell:** install as a PWA. The service worker caches application assets, not user documents or outputs.

## Technology

React 19, TypeScript, Vite, Tailwind CSS, Canvas and browser image APIs, `pdf-lib`, PDF.js, JSZip, and `vite-plugin-pwa`. Processing and preferences use browser APIs; there is no application server or database.

## Development

Requires Node.js 20 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). To access the development server from another device on the same Wi-Fi, use the laptop's LAN address and port `5173`.

Run checks and build the production site with:

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

The smoke tests exercise PDF merge, split, extraction, deletion, rotation, compression reporting, watermark, numbering, metadata, page resizing, and image-to-PDF. Production files are written to `dist/`.

## Mobile and deployment

The live app is hosted on GitHub Pages, so the laptop does not need to remain on. Open the live link above on a phone. To install it, use **Share → Add to Home Screen** in iPhone Safari or **Install app** in Android Chrome. Open the site once while online so the app shell can be cached for later offline use.

The `.github/workflows/pages.yml` workflow builds and deploys updates pushed to `main`. The repository and published site are public. Document processing still happens in the browser on the device using the site.

## Privacy

The app sends no file contents to a server and includes no analytics or tracking. Theme, favorites, and recent tools are stored in local browser storage. Document contents and output history are not persisted. Temporary object URLs are released after use.

## Limitations

- Image codec support depends on the browser. HEIC/HEIF and DOCX conversion are not included; PDF password encryption is unsupported.
- PDF compression optimizes document structure but does not re-encode scans or guarantee a smaller result. The app reports when output is not smaller.
- DPI metadata editing, passport photo presets, and one-click crop ratios are not included. PDF page resizing applies one paper size to all pages; watermark and page-number positions are fixed.
- PDF-to-image results download as a ZIP. Large files may use substantial browser memory, and a running PDF operation cannot be interrupted mid-task.
