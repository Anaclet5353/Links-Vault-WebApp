import React from 'react';
import { LinkItem as LinkItemType } from '../pages/HomePage';

interface LinkItemProps {
  link: LinkItemType;
  onEdit: () => void;
  onDelete: () => void;
}

const LinkItem: React.FC<LinkItemProps> = ({ link, onEdit, onDelete }) => {
  return (
    <div className="link-item">
      <div className="link-item-header">
        <h3>{link.title}</h3>
        <a href={link.url} target="_blank" rel="noopener noreferrer" className="link-url">
          {link.url}
        </a>
      </div>
      <p className="link-description">{link.description}</p>
      <div className="link-item-tags">
        {link.tags.map((tag, index) => (
          <span key={index}>{tag}</span>
        ))}
      </div>
      <div className="link-item-actions">
        <button onClick={onEdit} className="btn-edit">
          Edit
        </button>
        <button onClick={onDelete} className="btn-delete">
          Delete
        </button>
      </div>
    </div>
  );
};

export default LinkItem;