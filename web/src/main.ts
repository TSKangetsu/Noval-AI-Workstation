import "./styles/workbench.css";
import { WorkbenchApp } from "./ui/app";

function initPwaRegistration(): void {
  if (typeof window === "undefined") return;
  const proto = window.location.protocol;
  if (proto !== "http:" && proto !== "https:") return;
  const head = document.head;
  if (head && !head.querySelector('link[rel="manifest"]')) {
    const manifestLink = document.createElement("link");
    manifestLink.rel = "manifest";
    manifestLink.href = "/manifest.webmanifest";
    head.appendChild(manifestLink);

    const appleIcon = document.createElement("link");
    appleIcon.rel = "apple-touch-icon";
    appleIcon.href = "/icon-192.png";
    head.appendChild(appleIcon);
  }
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Ignore registration errors on non-HTTPS LAN origins
      });
    });
  }
}

initPwaRegistration();

const rootEl = document.getElementById("app");
if (!rootEl) {
  throw new Error("Missing #app mount container");
}

const app = new WorkbenchApp(rootEl);
void app.mount();
