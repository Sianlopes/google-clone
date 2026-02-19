import React, { useState } from 'react';

function SearchBar({ onSearch, onActionToast }) {
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (query.trim().length < 2) {
      setError('Please enter at least 2 characters.');
      return;
    }

    setError('');
    onSearch(query);
  };

  const handleChange = (event) => {
    setQuery(event.target.value);

    if (error && event.target.value.trim().length >= 2) {
      setError('');
    }
  };

  return (
    <section className="search-shell">
      <form className="search-form" onSubmit={handleSubmit} noValidate>
        <button type="submit" className="search-icon-button" aria-label="Search">
          <span className="search-glass">⌕</span>
        </button>
        <input
          type="search"
          placeholder="Search Google or type a URL"
          aria-label="Search"
          aria-invalid={Boolean(error)}
          value={query}
          onChange={handleChange}
        />
        <button type="button" className="search-tool" onClick={() => onActionToast('Voice search selected')}>
          🎙
        </button>
        <button type="button" className="search-tool" onClick={() => onActionToast('Google Lens selected')}>
          ◉
        </button>
        <button type="button" className="ai-mode" onClick={() => onActionToast('AI Mode selected')}>
          AI Mode
        </button>
      </form>
      {error && <p className="search-error">{error}</p>}
    </section>
  );
}

export default SearchBar;
