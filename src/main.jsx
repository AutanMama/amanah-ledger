import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/familjen-grotesk";
import "@fontsource/spline-sans-mono/500.css";
import "@fontsource/amiri/400.css";
import "./index.css";
import { PrefsProvider } from "./context/PrefsContext";
import { LedgerProvider } from "./context/LedgerContext";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <PrefsProvider>
        <LedgerProvider>
          <App />
        </LedgerProvider>
      </PrefsProvider>
    </BrowserRouter>
  </StrictMode>,
);
