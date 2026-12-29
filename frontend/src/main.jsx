import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/figtree';
import './index.css';
import App from './App.jsx';
import { AuthProvider } from './AuthContext.jsx';

// React's StrictMode is left out on purpose: during development it loads everything twice,
// which would double our paid Google requests.
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AuthProvider>
      <App />
    </AuthProvider>
  </BrowserRouter>,
);
