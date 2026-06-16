// main.jsx or index.js
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // Ensure this import
import App from './App';
import 'bootstrap/dist/css/bootstrap.min.css';
import keycloak from './keycloak';
import { useState } from "react";

const [initialized, setInitialized] = useState(false);

keycloak
      .init({
        onLoad: "check-sso",
        pkceMethod: "S256",
        checkLoginIframe: false,
      })
      .catch((err) => {
        console.error("Keycloak init failed", err);
      });
setInitialized(true);

ReactDOM.createRoot(document.getElementById('root')!).render(
  // <React.StrictMode>
    <BrowserRouter> 
      <App />
    </BrowserRouter>
  // </React.StrictMode>
);