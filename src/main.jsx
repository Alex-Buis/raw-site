import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/chakra-petch/500.css';
import '@fontsource/chakra-petch/600.css';
import '@fontsource/chakra-petch/700.css';
import './styles/base.css';
import App from './App.jsx';
import { getConsent, loadStats } from './lib/consent.js';

if (getConsent()) loadStats();
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
