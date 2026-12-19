import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import EnglishApp from "./ui";

const root = document.getElementById("root");
if (root) createRoot(root).render(<StrictMode><EnglishApp /></StrictMode>);
