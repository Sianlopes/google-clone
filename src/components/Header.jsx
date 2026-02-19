import React from 'react';
import Navbar from './Navbar';

function Header({ items, activeItem, onNavChange }) {
  return (
    <header className="ntp-header">
      <div className="header-right">
        <Navbar items={items} activeItem={activeItem} onChange={onNavChange} />
        <button type="button" className="apps-button" aria-label="Google apps">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </button>
        <button type="button" className="profile-button" aria-label="Profile">
          SL
        </button>
      </div>
    </header>
  );
}

export default Header;
