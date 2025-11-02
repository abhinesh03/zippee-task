import React from 'react';
import ReactDOM from 'react-dom/client';
// import { App } from './components/App';
// import { AuthProvider } from './components/auth/AuthProvider';
import './index.css';
import { AuthProvider } from './Component/auth/AuthProvider';
import { App } from './Component/App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
