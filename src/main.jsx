import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App"; // make sure the path is correct

// Render the App component into the root div
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
