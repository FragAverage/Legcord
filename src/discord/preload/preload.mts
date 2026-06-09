import type { RelayWindow } from "../../@types/relayWindow.js";
import "./bridge.js";
import "./mods/shelter.mjs";
import "./mods/vencord.mjs";
import "./mods/equicord.mjs";
import "./mods/custom.mjs";
import "./plugins.mjs";
import "./patches.mjs";
import "./newTitlebar.mjs";
import "./titlebar.mjs";
import "./themes.js";

console.log("Relay");
window.localStorage.setItem("hideNag", "true");
declare global {
    interface Window {
        relay: RelayWindow;
    }
}
