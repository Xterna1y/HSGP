import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { useStore } from "./store/useStore";

// Initialize store on app load
const initializeApp = () => {
  const store = useStore.getState();
  store.initialize();
};

initializeApp();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
