import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/index.css';
import { loadWebFonts } from './lib/fonts';
import App from './App';

// Kick off font activation before React renders anything.
loadWebFonts();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
