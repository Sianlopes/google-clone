# Google Clone - Activity 3 (React + Vite)

Single-page React implementation of a Google-style interface using reusable components, props, hooks, and state-driven interactivity.

## Requirements Covered

- Converted static HTML/CSS/JS into a React SPA
- 5+ reusable components (`Header`, `Navbar`, `SearchBar`, `Shortcuts`, `ContactForm`, `Customizer`, `Toast`)
- Props used for data and callbacks
- State-driven UI only (`useState`, `useEffect`)
- Implemented features:
  - Light/Dark theme toggle with `localStorage`
  - Form validation using `useState`
  - Click interactions with toast feedback
  - Show/hide customizer panel using conditional rendering
  - Active navigation highlight
- Responsive layout for desktop/mobile

## Project Structure

```text
src/
  App.jsx
  main.jsx
  App.css
  data.js
  components/
    Header.jsx
    Navbar.jsx
    SearchBar.jsx
    Shortcuts.jsx
    ContactForm.jsx
    Customizer.jsx
    Toast.jsx
```

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Notes

- Entry HTML is `index.html` with a `#root` mount point.
- No direct DOM manipulation is used in app logic.
