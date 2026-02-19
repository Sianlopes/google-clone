import React from 'react';

function Shortcuts({ items, onShortcutClick }) {
  return (
    <section className="shortcuts" aria-label="Quick shortcuts">
      {items.map((item) => (
        <article className="shortcut-item" key={item.id}>
          <button
            type="button"
            className="shortcut-btn"
            onClick={() => onShortcutClick(`${item.title} opened`)}
            aria-label={item.title}
          >
            <span className={`shortcut-icon ${item.iconClass}`}>{item.icon}</span>
          </button>
          <p className="shortcut-title">{item.title}</p>
        </article>
      ))}
    </section>
  );
}

export default Shortcuts;
