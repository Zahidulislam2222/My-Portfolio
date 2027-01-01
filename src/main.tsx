import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import { countVisit } from "./lib/visit-counter";
import "./index.css";

const root = document.getElementById("root")!;
// Production pages arrive prerendered (scripts/prerender.mjs); the dev server sends an empty root.
if (root.hasChildNodes()) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);

countVisit();
