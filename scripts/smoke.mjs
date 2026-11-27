import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { PDFDocument } from 'pdf-lib';
import JSZip from 'jszip';

const server = await createServer({ configFile: './vite.config.ts', server: { middlewareMode: true, hmr: false }, appType: 'custom' });
try {
  const { processPdf } = await server.ssrLoadModule('/src/services/pdf.ts');
  const first = await PDFDocument.create();
  first.addPage([300, 400]);
  const second = await PDFDocument.create();
  second.addPage([500, 600]);
  const makeFile = async (doc, name) => new File([await doc.save()], name, { type: 'application/pdf' });
  const one = await makeFile(first, 'one.pdf');
  const two = await makeFile(second, 'two.pdf');

  const merged = await processPdf([one, two], 'merge-pdf', {});
  assert.equal((await PDFDocument.load(await merged.blob.arrayBuffer())).getPageCount(), 2, 'merge includes both pages');
  const split = await processPdf([merged.blob], 'split-pdf', { pages: '1-2', each: true });
  assert.equal(Object.keys((await JSZip.loadAsync(await split.blob.arrayBuffer())).files).length, 2, 'split creates one PDF per page in a ZIP');
  const extracted = await processPdf([merged.blob], 'extract-pdf', { pages: '2' });
  assert.equal((await PDFDocument.load(await extracted.blob.arrayBuffer())).getPageCount(), 1, 'page range extraction outputs one page');
  const deleted = await processPdf([merged.blob], 'delete-pages', { pages: '1' });
  assert.equal((await PDFDocument.load(await deleted.blob.arrayBuffer())).getPageCount(), 1, 'page deletion removes selected page');
  const rotated = await processPdf([one], 'rotate-pdf', { degrees: 90 });
  assert.equal((await PDFDocument.load(await rotated.blob.arrayBuffer())).getPage(0).getRotation().angle, 90, 'rotation is saved');
  const stamped = await processPdf([one], 'watermark', { text: 'LOCAL TEST', opacity: 0.2, fontSize: 18 });
  assert.equal((await PDFDocument.load(await stamped.blob.arrayBuffer())).getPageCount(), 1, 'watermark produces a readable PDF');
  const numbered = await processPdf([one], 'number-pages', { start: 7, fontSize: 12 });
  assert.equal((await PDFDocument.load(await numbered.blob.arrayBuffer())).getPageCount(), 1, 'page numbering produces a readable PDF');
  const metadata = await processPdf([one], 'metadata', { title: 'Smoke test', author: 'Local' });
  const metaDoc = await PDFDocument.load(await metadata.blob.arrayBuffer());
  assert.equal(metaDoc.getTitle(), 'Smoke test', 'metadata is written');
  const resized = await processPdf([one], 'resize-pdf', { pageSize: 'A5', orientation: 'Landscape' });
  const dimensions = (await PDFDocument.load(await resized.blob.arrayBuffer())).getPage(0).getSize();
  assert.ok(dimensions.width > dimensions.height, 'page resize honors landscape orientation');
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+cXioAAAAASUVORK5CYII=', 'base64');
  const imagePdf = await processPdf([new File([png], 'pixel.png', { type: 'image/png' })], 'image-to-pdf', { pageSize: 'A4', margin: 24, orientation: 'Portrait' });
  assert.equal((await PDFDocument.load(await imagePdf.blob.arrayBuffer())).getPageCount(), 1, 'image-to-PDF makes a one-page document');
  const compressed = await processPdf([one], 'compress-pdf', {});
  assert.equal(compressed.smaller, compressed.blob.size < one.size, 'compression only reports whether the file got smaller');
  console.log('PDF smoke checks passed: merge, split ZIP, extract, delete, rotate, compress reporting, watermark, numbering, metadata, page resize, image-to-PDF.');
} finally {
  await server.close();
}
