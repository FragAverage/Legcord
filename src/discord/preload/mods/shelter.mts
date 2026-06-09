const { ipcRenderer, webFrame } = require("electron");

import type { ModBundle } from "../../../@types/ModBundle.js";

const requiredPlugins: Record<string, [string, { isVisible: boolean; allowedActions: Record<string, true> }]> = {
    "relay-arrpc": ["relay://plugins/rpc/", { isVisible: false, allowedActions: {} }],
    "relay-settings": ["relay://plugins/settings/", { isVisible: false, allowedActions: {} }],
    "relay-power": ["relay://plugins/power/", { isVisible: false, allowedActions: {} }],
    "relay-screenshare": ["relay://plugins/screenshare/", { isVisible: false, allowedActions: {} }],
    "relay-titlebar": ["relay://plugins/titlebar/", { isVisible: false, allowedActions: {} }],
};
if (process.platform === "darwin") {
    requiredPlugins["relay-touchbar"] = [
        "relay://plugins/touchbar/",
        { isVisible: true, allowedActions: { toggle: true } },
    ];
}
async function inject() {
    try {
        await ipcRenderer.invoke("getShelterBundle").then(async (bundle: ModBundle) => {
            if (bundle?.enabled) {
                await webFrame.executeJavaScript(`(()=>{
                const SHELTER_INJECTOR_PLUGINS = ${JSON.stringify(requiredPlugins)};
                ${bundle.js}
            })()`);
            }
        });
    } catch (e) {
        console.error(e);
    }
}
inject();
