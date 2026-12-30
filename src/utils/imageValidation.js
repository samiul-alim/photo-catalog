// Base64 forms of the PNG and JPEG file signatures. The browser derives the MIME
// type from the file extension, so the content has to be checked as well.
const UPLOADABLE_PREFIXES = [
  'data:image/png;base64,iVBORw0KGgo',
  'data:image/jpeg;base64,/9j/'
];

// Wider than the upload rule so photos saved by earlier versions stay visible.
const RASTER_DATA_URL = /^data:image\/(png|jpeg|gif|webp|bmp|avif);base64,/;

export const isUploadableImage = dataUrl =>
  typeof dataUrl === 'string' && UPLOADABLE_PREFIXES.some(prefix => dataUrl.startsWith(prefix));

export const isStoredImage = dataUrl =>
  typeof dataUrl === 'string' && RASTER_DATA_URL.test(dataUrl);
