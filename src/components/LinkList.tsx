import React from 'react';
import LinkItem from './LinkItem';
import { LinkItem as LinkItemType } from '../pages/HomePage';

interface LinkListProps {
  links: LinkItemType[];
  onEdit: (link: LinkItemType) => void;
  onDelete: (id: string) => void;
}

const LinkList: React.FC<LinkListProps> = ({ links, onEdit, onDelete }) => {
  return (
    <div className="link-list">
      {links.length > 0 ? (
        links.map((link) => (
          <LinkItem
            key={link.id}
            link={link}
            onEdit={() => onEdit(link)}
            onDelete={() => onDelete(link.id)}
          />
        ))
      ) : (
        <p className="no-links-message">No links saved yet. Add a new link above!</p>
      )}
    </div>
  );
};

export default LinkList;