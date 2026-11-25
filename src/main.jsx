import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { MotionPrefsProvider } from "./context/MotionPrefs.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <MotionPrefsProvider>
      <App />
    </MotionPrefsProvider>
  </StrictMode>,
);
