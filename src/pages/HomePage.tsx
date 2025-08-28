import React, { useState } from 'react';
import Header from '../components/Header';
import LinkForm from '../components/LinkForm';
import LinkList from '../components/LinkList';
import SearchBar from '../components/SearchBar';
import useLocalStorage from '../hooks/useLocalStorage';

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  description: string;
  tags: string[];
}

const HomePage: React.FC = () => {
  const [links, setLinks] = useLocalStorage<LinkItem[]>('links-vault', []);
  const [editingLink, setEditingLink] = useState<LinkItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSaveLink = (link: LinkItem) => {
    if (editingLink) {
      setLinks(
        links.map((item) => (item.id === link.id ? link : item))
      );
      setEditingLink(null);
    } else {
      setLinks([...links, { ...link, id: Date.now().toString() }]);
    }
  };

  const handleDeleteLink = (id: string) => {
    if (window.confirm('Are you sure you want to delete this link?')) {
      setLinks(links.filter((link) => link.id !== id));
    }
  };

  const filteredLinks = links.filter((link) => {
    const searchString = searchTerm.toLowerCase();
    return (
      link.title.toLowerCase().includes(searchString) ||
      link.url.toLowerCase().includes(searchString) ||
      link.description.toLowerCase().includes(searchString) ||
      link.tags.some((tag) => tag.toLowerCase().includes(searchString))
    );
  });

  return (
    <div>
      <Header />
      <main className="container">
        <LinkForm onSave={handleSaveLink} editingLink={editingLink} setEditingLink={setEditingLink} />
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <LinkList
          links={filteredLinks}
          onEdit={setEditingLink}
          onDelete={handleDeleteLink}
        />
      </main>
    </div>
  );
};

export default HomePage;