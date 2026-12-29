/// <reference types="vite/client" />
import { hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

hydrateRoot(
  document.getElementById("root")!,
  <App base={import.meta.env.BASE_URL} />,
);
