import React from 'react';

function Customizer({
  theme,
  selectedColor,
  colorOptions,
  hasBackgroundImage,
  isContactOpen,
  onThemeToggle,
  onColorChange,
  onImageUpload,
  onImageRemove,
  onContactToggle,
  onClose
}) {
  const handleFileChange = (event) => {
    const uploadedFile = event.target.files?.[0];

    if (!uploadedFile) {
      return;
    }

    onImageUpload(uploadedFile);
    event.target.value = '';
  };

  return (
    <aside className="customizer" aria-label="Customizer panel">
      <h4>Customize Chrome</h4>
      <p className="customizer-copy">Choose background and layout tools.</p>

      <div className="theme-toggle-row">
        <span>Theme</span>
        <button type="button" onClick={onThemeToggle}>
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
      </div>

      <div className="color-list">
        {colorOptions.map((color) => (
          <button
            key={color.id}
            type="button"
            className="color-dot"
            style={{
              background: color.value,
              outline: selectedColor === color.value ? '2px solid var(--text)' : 'none'
            }}
            onClick={() => onColorChange(color.value)}
            aria-label={`Set background ${color.name}`}
          />
        ))}
      </div>

      <label className="upload-wrap" htmlFor="background-upload">
        Upload background image (max 2MB)
      </label>
      <input id="background-upload" className="upload-input" type="file" accept="image/*" onChange={handleFileChange} />

      <div className="customizer-actions">
        <button type="button" onClick={onContactToggle}>
          {isContactOpen ? 'Hide Contact Form' : 'Show Contact Form'}
        </button>
        <button type="button" onClick={onClose}>
          Close
        </button>
        {hasBackgroundImage && (
          <button type="button" onClick={onImageRemove}>
            Remove Image
          </button>
        )}
      </div>
    </aside>
  );
}

export default Customizer;
