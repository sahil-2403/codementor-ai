import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import AppErrorBoundary from './components/common/AppErrorBoundary.jsx';
import AppToaster from './components/feedback/AppToaster.jsx';
import AuthInterceptor from './features/auth/AuthInterceptor.jsx';
import { store } from './store/store.js';
import App from './App.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <AppErrorBoundary>
        <BrowserRouter>
          <AuthInterceptor>
            <App />
          </AuthInterceptor>
          <AppToaster />
        </BrowserRouter>
      </AppErrorBoundary>
    </Provider>
  </React.StrictMode>
);
