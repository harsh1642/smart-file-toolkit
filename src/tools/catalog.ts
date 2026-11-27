import type { Tool } from '../types';
export const tools: Tool[] = [
 {id:'resize',name:'Image resizer',description:'Change image dimensions with precise control.',category:'Image Tools',icon:'Resize',popular:true},
 {id:'compress-image',name:'Image compressor',description:'Reduce image file size with quality controls.',category:'Image Tools',icon:'Compress',popular:true},
 {id:'convert-image',name:'Image converter',description:'Convert JPG, PNG and WebP formats.',category:'Image Tools',icon:'Images'},
 {id:'crop',name:'Image cropper',description:'Crop images to a custom or preset ratio.',category:'Image Tools',icon:'Crop'},
 {id:'rotate-image',name:'Rotate & flip',description:'Rotate images and flip them in either direction.',category:'Image Tools',icon:'Rotate'},
 {id:'gray',name:'Grayscale converter',description:'Create a monochrome version of an image.',category:'Image Tools',icon:'Palette'},
 {id:'image-info',name:'Image information',description:'Inspect format, dimensions and file size.',category:'Document Utilities',icon:'Info'},
 {id:'merge-pdf',name:'Merge PDF',description:'Combine multiple PDFs in your chosen order.',category:'PDF Tools',icon:'Merge',popular:true},
 {id:'split-pdf',name:'Split PDF',description:'Extract a page range or split every page.',category:'PDF Tools',icon:'Split'},
 {id:'compress-pdf',name:'Compress PDF',description:'Remove redundant structures and optimize output.',category:'File Compression',icon:'Compress'},
 {id:'image-to-pdf',name:'Image to PDF',description:'Turn JPG and PNG images into a PDF.',category:'Image to PDF',icon:'FileImage'},
 {id:'pdf-to-image',name:'PDF to image',description:'Render PDF pages to PNG or JPG images.',category:'PDF to Image',icon:'FileImage'},
 {id:'rotate-pdf',name:'Rotate PDF pages',description:'Rotate every page in a PDF.',category:'PDF Tools',icon:'Rotate'},
 {id:'extract-pdf',name:'Extract PDF pages',description:'Save selected pages as a new PDF.',category:'PDF Tools',icon:'Files'},
 {id:'delete-pages',name:'Delete PDF pages',description:'Remove pages and save a revised PDF.',category:'PDF Tools',icon:'Trash'},
 {id:'resize-pdf',name:'Resize PDF pages',description:'Place pages on A3, A4, A5, Letter or custom sheets.',category:'PDF Tools',icon:'Resize'},
 {id:'watermark',name:'PDF watermark',description:'Stamp text on every page with adjustable opacity.',category:'PDF Tools',icon:'Stamp'},
 {id:'number-pages',name:'PDF page numbers',description:'Add page numbers to your document.',category:'PDF Tools',icon:'ListOrdered'},
 {id:'metadata',name:'PDF metadata',description:'View and update document properties.',category:'Document Utilities',icon:'FileText'},
 {id:'size-check',name:'File size checker',description:'Check the size and type of any local file.',category:'Document Utilities',icon:'Gauge'},
 {id:'page-count',name:'PDF page counter',description:'Find the number of pages in a PDF.',category:'Document Utilities',icon:'Hash'},
 {id:'zip',name:'Create ZIP',description:'Bundle multiple files into a ZIP archive.',category:'Document Utilities',icon:'Archive'}
];
export const categories = ['All tools','Image Tools','PDF Tools','Image to PDF','PDF to Image','File Compression','Document Utilities','Recent Files','Favorites','Settings'];
