import React from 'react';
import truncate from '../utils/truncate';

const PhotoGrid = ({ photos, selectedIds, onOpen, onToggle }) => (
  <ul className="photo-grid">
    {photos.map((photo, index) => (
      <li key={photo.id} className="photo-tile">
        <button type="button" className="photo-tile-open" aria-label={`Open ${photo.title}`} onClick={() => onOpen(index)}>
          <img src={photo.photo} alt={photo.title} />
        </button>
        <input
          type="checkbox"
          className="photo-tile-select"
          aria-label={`Select ${photo.title}`}
          checked={selectedIds.includes(photo.id)}
          onChange={() => onToggle(photo.id)}
        />
        <div className="photo-tile-caption">{truncate(photo.title, 20)} - <i>{photo.location}</i></div>
      </li>
    ))}
  </ul>
);

export default PhotoGrid;
