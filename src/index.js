import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { PersistGate } from "redux-persist/integration/react";
import { Provider } from "react-redux";
// Import Provider from react-redux
 // Import the Redux store
import store from './store';
import { persistor } from './store';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}> {/* Wrap the App component with Provider */}
      <App />
    </PersistGate>
    </Provider>,
);

reportWebVitals();
