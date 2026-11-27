# Smart File Toolkit

A free, local-first toolkit for common image and PDF jobs. Files are processed in your browser and are not uploaded. There are no accounts, analytics, advertising, paid APIs, or cloud services.

## Run locally

This development workspace has a portable Node.js 24 runtime for macOS on Apple silicon under `.runtime/`. Start the local server with:

```sh
./scripts/dev.sh
```

Keep the terminal open while the server runs, then open **http://localhost:5173/** in your browser. Stop the server with `Ctrl+C`.

The runtime is ignored by Git and is not included in the published repository. On a fresh clone or another computer, install Node.js 20 or newer and npm, then run:

```sh
npm install
npm run dev
```

The checked-in application source and npm dependencies are platform independent. No API keys or external conversion services are needed.

## Open from a phone

For temporary access while the laptop is on, connect both devices to the same Wi-Fi and open `http://<laptop-LAN-address>:5173` after starting the development server. For access without the laptop, deploy to GitHub Pages using the workflow below and open its HTTPS URL instead.

## Install as a PWA

Build or preview the app over localhost or HTTPS, then use the browser's **Install app** or **Add to Home Screen** command. iPhone installation is available through Safari's Share menu where supported. The service worker caches the application shell, bundled code, styles, icon, and PDF rendering worker. It never caches user documents or generated files.

## Host it for mobile access

The included GitHub Actions workflow in `.github/workflows/pages.yml` builds and deploys the app to GitHub Pages whenever code is pushed to `main`. After its first successful deployment, GitHub provides a URL in this form: `https://<owner>.github.io/<repository>/`. Open that HTTPS link on your phone and optionally install it as a PWA. The laptop does not need to stay on; GitHub hosts only the static app files, while document processing still happens in the phone's browser.

GitHub Pages sites are public on the internet. GitHub Free requires a public repository for Pages; a private source repository on an eligible paid plan still produces a public site. Choose visibility with that in mind. [GitHub Pages plan and visibility details](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Build and checks

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

`npm test` runs local sample-PDF smoke checks for merge, extraction, deletion, rotation, watermark, numbering, metadata, and page resizing. `npm run build` runs the TypeScript project build and emits the offline-ready static site in `dist/`.

## Included features

- **Images:** batch resize, quality compression with target-size attempts, JPG/PNG/WebP conversion, coordinate crop, rotate and flip, grayscale, image details and file-size inspection.
- **PDFs:** merge, split to page files or selected ranges, structural optimization, image-to-PDF, PDF-to-PNG/JPG ZIP, rotate, extract or delete pages, resize pages to common paper sizes, text watermark, page numbering, and metadata editing.
- **Utilities:** PDF page count, file-size/type information, ZIP creation, favorites, recent tools, dark mode, responsive layout, and installable offline shell.

## Privacy

Image and PDF operations use browser APIs and local JavaScript libraries. No file content is sent over the network. Preferences for theme, favorites, and recently opened tools are saved in local storage; document contents and output history are not persisted. Temporary object URLs are revoked when image decoding completes or a download is triggered.

## Known limitations

- The browser's Canvas API determines supported image codecs. HEIC/HEIF is not included because browsers do not decode it consistently without an additional codec; DOCX/PDF conversion is also omitted because it needs a local office engine such as LibreOffice.
- PDF password encryption is not offered: `pdf-lib` does not provide PDF encryption. No password feature is presented as working.
- PDF compression only rewrites/optimizes PDF structure. It does not re-encode embedded scans or promise a smaller file; the app reports when the result is not smaller.
- DPI metadata editing is not exposed. Resizing pixels and changing print-resolution metadata are different operations; Canvas output can change pixel dimensions but does not provide reliable DPI metadata writing.
- Passport photo presets, one-click crop ratio presets, and selected DPI metadata are not included yet. PDF page resize applies one paper size to every page in the document.
- Watermarks use a fixed diagonal center position, and page numbers use a fixed center-bottom position. Fine-grained positioning and numbering formats are not available yet.
- PDF-to-image output is packaged as a ZIP. The app does not keep an output gallery after the page is closed.
- Large jobs run in the browser tab; image processing is not moved to Web Workers. Cancel is checked between images in a batch and cannot interrupt a single in-progress PDF operation.
- PDF rendering and processing of very large documents can use substantial memory because they run in the browser tab.

## Technology

React 19, TypeScript, Vite, Tailwind CSS, Canvas and browser image APIs, `pdf-lib`, PDF.js, JSZip, IndexedDB-free local preference storage, and `vite-plugin-pwa`. All are free/open-source dependencies.
