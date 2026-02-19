import React, { useEffect, useState } from 'react';
import './App.css';
import { navItems, shortcutItems, presetBackgroundColors } from './data';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import Shortcuts from './components/Shortcuts';
import ContactForm from './components/ContactForm';
import Customizer from './components/Customizer';
import Toast from './components/Toast';
import Footer from './components/Footer';

const DEFAULT_BACKGROUND_IMAGE =
  'https://images.unsplash.com/photo-1504870712357-65ea720d6078?auto=format&fit=crop&w=1920&q=80';

const STORAGE_KEYS = {
  theme: 'google-clone-theme',
  activeNav: 'google-clone-active-nav',
  bgColor: 'google-clone-bg-color',
  bgImage: 'google-clone-bg-image'
};
const MAX_BG_IMAGE_BYTES = 2 * 1024 * 1024;
const MAX_BG_DATA_URL_LENGTH = Math.floor((MAX_BG_IMAGE_BYTES * 4) / 3) + 256;

const readStorage = (key) => {
  try {
    return localStorage.getItem(key);
  } catch (_error) {
    return null;
  }
};

const writeStorage = (key, value) => {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch (_error) {
    return false;
  }
};

const removeStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (_error) {
    return;
  }
};

function App() {
  const [theme, setTheme] = useState(() => {
    const storedTheme = readStorage(STORAGE_KEYS.theme);
    return storedTheme === 'dark' ? 'dark' : 'light';
  });
  const [activeNav, setActiveNav] = useState(() => {
    const storedNav = readStorage(STORAGE_KEYS.activeNav);
    const exists = navItems.some((item) => item.id === storedNav);
    return exists ? storedNav : navItems[0].id;
  });
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [backgroundColor, setBackgroundColor] = useState(
    () => readStorage(STORAGE_KEYS.bgColor) || presetBackgroundColors[0].value
  );
  const [backgroundImage, setBackgroundImage] = useState(() => {
    const storedImage = readStorage(STORAGE_KEYS.bgImage) || '';

    if (!storedImage.startsWith('data:image/')) {
      return '';
    }

    if (storedImage.length > MAX_BG_DATA_URL_LENGTH) {
      removeStorage(STORAGE_KEYS.bgImage);
      return '';
    }

    return storedImage;
  });
  const [toast, setToast] = useState({
    visible: false,
    message: '',
    type: 'info'
  });

  useEffect(() => {
    writeStorage(STORAGE_KEYS.theme, theme);
  }, [theme]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.activeNav, activeNav);
  }, [activeNav]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.bgColor, backgroundColor);
  }, [backgroundColor]);

  useEffect(() => {
    if (!backgroundImage) {
      removeStorage(STORAGE_KEYS.bgImage);
      return;
    }

    const didSave = writeStorage(STORAGE_KEYS.bgImage, backgroundImage);

    if (!didSave) {
      setBackgroundImage('');
      showToast('Saved image is too large for local storage.', 'error');
    }
  }, [backgroundImage]);

  const showToast = (message, type = 'info') => {
    setToast({
      visible: true,
      message,
      type
    });
  };

  const hideToast = () => {
    setToast((prev) => ({ ...prev, visible: false }));
  };

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    showToast(`Switched to ${theme === 'light' ? 'dark' : 'light'} theme`);
  };

  const handleSearch = (query) => {
    const trimmedQuery = query.trim();

    if (trimmedQuery.length < 2) {
      showToast('Search must be at least 2 characters.', 'error');
      return;
    }

    showToast(`Searching for "${trimmedQuery}"`);
  };

  const handleNavChange = (id, label) => {
    setActiveNav(id);
    showToast(`Switched to ${label}`);
  };

  const handleBackgroundImageUpload = (file) => {
    if (!file) {
      return;
    }

    if (file.size > MAX_BG_IMAGE_BYTES) {
      showToast('Image must be smaller than 2MB.', 'error');
      return;
    }

    const fileReader = new FileReader();

    fileReader.onload = () => {
      const fileAsDataUrl = String(fileReader.result || '');

      if (!fileAsDataUrl) {
        showToast('Unable to process image.', 'error');
        return;
      }

      setBackgroundImage(fileAsDataUrl);
      showToast('Background image updated');
    };

    fileReader.onerror = () => {
      showToast('Unable to process image.', 'error');
    };

    fileReader.readAsDataURL(file);
  };

  const removeBackgroundImage = () => {
    setBackgroundImage('');
    showToast('Background image removed');
  };

  const appStyle = {
    '--custom-bg-color': backgroundColor,
    '--custom-bg-image': `url("${backgroundImage || DEFAULT_BACKGROUND_IMAGE}")`
  };

  return (
    <div className={`app ${theme}`} style={appStyle}>
      <Header
        items={navItems}
        activeItem={activeNav}
        onNavChange={handleNavChange}
      />

      <main className="newtab-main">
        <section className="doodle-card" aria-label="Google doodle">
          <h1 className="logo" aria-label="Google">
            G<span className="logo-accent">oo</span>gle
          </h1>
        </section>

        <SearchBar onSearch={handleSearch} onActionToast={showToast} />

        <Shortcuts items={shortcutItems} onShortcutClick={showToast} />

        {isContactOpen && (
          <section className="contact-wrap">
            <ContactForm onSuccess={showToast} />
          </section>
        )}
      </main>

      {isCustomizerOpen && (
        <Customizer
          theme={theme}
          selectedColor={backgroundColor}
          colorOptions={presetBackgroundColors}
          hasBackgroundImage={Boolean(backgroundImage)}
          isContactOpen={isContactOpen}
          onThemeToggle={handleThemeToggle}
          onColorChange={setBackgroundColor}
          onImageUpload={handleBackgroundImageUpload}
          onImageRemove={removeBackgroundImage}
          onContactToggle={() => setIsContactOpen((prev) => !prev)}
          onClose={() => setIsCustomizerOpen(false)}
        />
      )}

      <Footer onToggleCustomizer={() => setIsCustomizerOpen((prev) => !prev)} />

      <Toast visible={toast.visible} message={toast.message} type={toast.type} onClose={hideToast} />
    </div>
  );
}

export default App;
