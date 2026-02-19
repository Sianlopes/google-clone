import React from 'react';

function Navbar({ items, activeItem, onChange }) {
  return (
    <nav className="top-nav" aria-label="Google quick links">
      {items.map((item) => {
        const isActive = activeItem === item.id;

        return (
          <button
            key={item.id}
            type="button"
            className={`top-nav-link ${isActive ? 'active' : ''}`}
            onClick={() => onChange(item.id, item.label)}
            aria-current={isActive ? 'page' : undefined}
          >
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}

export default Navbar;
