import { isStoredImage } from './imageValidation';

const STORAGE_KEY = 'mpc-images';

const isValidPhoto = item =>
  Boolean(item) &&
  ['id', 'title', 'location', 'date'].every(field => typeof item[field] === 'string') &&
  isStoredImage(item.photo);

// localStorage can be edited or corrupted, so its content is untrusted.
export const loadCatalog = () => {
  try {
    const catalog = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(catalog) ? catalog.filter(isValidPhoto) : [];
  } catch (error) {
    return [];
  }
};

export const saveCatalog = catalog => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(catalog));
};
