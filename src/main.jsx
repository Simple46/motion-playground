import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { MotionPrefsProvider } from "./context/MotionPrefs.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <MotionPrefsProvider>
          <App />
        </MotionPrefsProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
);
