import React, { useState, useEffect } from 'react';
import { LinkItem } from '../pages/HomePage';

interface LinkFormProps {
  onSave: (link: LinkItem) => void;
  editingLink: LinkItem | null;
  setEditingLink: (link: LinkItem | null) => void;
}

const LinkForm: React.FC<LinkFormProps> = ({ onSave, editingLink, setEditingLink }) => {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');

  useEffect(() => {
    if (editingLink) {
      setTitle(editingLink.title);
      setUrl(editingLink.url);
      setDescription(editingLink.description);
      setTags(editingLink.tags.join(', '));
    } else {
      setTitle('');
      setUrl('');
      setDescription('');
      setTags('');
    }
  }, [editingLink]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url) {
      alert('Title and URL are required.');
      return;
    }

    const newLink: LinkItem = {
      id: editingLink ? editingLink.id : '',
      title,
      url,
      description,
      tags: tags.split(',').map((tag) => tag.trim()).filter(Boolean),
    };
    onSave(newLink);
  };

  const handleCancel = () => {
    setEditingLink(null);
  };

  return (
    <div className="link-form-container">
      <h2>{editingLink ? 'Edit Link' : 'Add New Link'}</h2>
      <form onSubmit={handleSubmit} className="link-form">
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="url">Link (URL)</label>
          <input
            id="url"
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        <div className="form-group">
          <label htmlFor="tags">Tags (comma separated)</label>
          <input
            id="tags"
            type="text"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </div>
        <div className="link-form-buttons">
          {editingLink && (
            <button type="button" onClick={handleCancel} className="btn-cancel">
              Cancel
            </button>
          )}
          <button type="submit" className="btn-save">
            {editingLink ? 'Update' : 'Save'} Link
          </button>
        </div>
      </form>
    </div>
  );
};

export default LinkForm;