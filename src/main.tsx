
import React from "react";
import ReactDOM from "react-dom/client";
import AppRoutes from "./AppRoutes";
import { LanguageProvider } from "./context/LanguageContext";

import "./index.css";
import "./App.css";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <LanguageProvider>
      <AppRoutes />
    </LanguageProvider>
  </React.StrictMode>
);
