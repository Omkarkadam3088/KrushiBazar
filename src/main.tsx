
import React from "react";
import ReactDOM from "react-dom/client";
import AppRoutes from "./AppRoutes";

import { LanguageProvider } from "./context/LanguageContext";
import { EnquiryProvider } from "./context/EnquiryContext";
import { ThemeProvider } from "./context/ThemeContext";

import "./index.css";
import "./App.css";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <EnquiryProvider>
          <AppRoutes />
        </EnquiryProvider>
      </LanguageProvider>
    </ThemeProvider>
  </React.StrictMode>
);
