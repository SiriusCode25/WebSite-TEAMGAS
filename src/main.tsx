import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Tier 1 Google Maps quota & auth failure listener
const quotaWindow = window as unknown as {
  gm_authFailure?: () => void;
};

quotaWindow.gm_authFailure = () => {
  window.dispatchEvent(new Event('gmp-quota-exceeded'));
};

const originalConsoleError = console.error.bind(console);
console.error = (...args: unknown[]) => {
  const joined = args.map((item) => String(item ?? '')).join(' ');
  if (
    joined.includes('OverQuotaMapError') ||
    joined.includes('QuotaExceededError') ||
    joined.includes('RESOURCE_EXHAUSTED')
  ) {
    window.dispatchEvent(new Event('gmp-quota-exceeded'));
  }
  originalConsoleError(...args);
};

createRoot(document.getElementById('root')!).render(<App />);
