import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import '../doctor-booking-system/react-app/src/styles/global.css';
import App from './App.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
