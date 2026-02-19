import React from 'react';

function Footer({ onToggleCustomizer }) {
  return (
    <footer className="ntp-footer">
      <p className="photo-credit">Photo by Giulio Rosso Chioso</p>
      <button type="button" className="customize-fab" onClick={onToggleCustomizer} aria-label="Customize page">
        ✎
      </button>
    </footer>
  );
}

export default Footer;
