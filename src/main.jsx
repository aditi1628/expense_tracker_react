// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import store, { persistor } from "./redux/store"; // path may be src/redux/store.js
import { PersistGate } from "redux-persist/integration/react";
import App from "./App";
import "../src/index.css";
import "./styles/Home.css";
import "./styles/Navbar.css";
import "./styles/Login.css";
import "./styles/AddTransaction.css";
import "./styles/History.css";
import { ThemeProvider } from "../src/theme/ThemeContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </PersistGate>
    </Provider>
  </React.StrictMode>
);
