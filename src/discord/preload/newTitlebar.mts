const { ipcRenderer } = require("electron");

import { addStyle } from "../../common/dom.js";
import { sleep } from "../../common/sleep.js";

if (
    ipcRenderer.sendSync("getConfig", "windowStyle") === "default" ||
    ipcRenderer.sendSync("getConfig", "windowStyle") === "overlay"
) {
    document.addEventListener("DOMContentLoaded", () => {
        document.body.setAttribute("relay-platform", ipcRenderer.sendSync("getOS"));
        addStyle("relay://assets/css/baseTitlebar.css");
        sleep(500);
        switch (ipcRenderer.sendSync("getOS")) {
            case "darwin":
                // breaks traffic lights with bar__ and hidden__ classes
                // document.body.setAttribute("class", "platform-osx");
                addStyle("relay://assets/css/darwinTitlebar.css");
                break;
            case "win32":
                document.body.setAttribute("class", "platform-win");
                addStyle("relay://assets/css/winTitlebar.css");
                break;
            case "linux":
                document.body.setAttribute("class", "platform-linux");
                addStyle("relay://assets/css/linuxTitlebar.css");
                break;
            default:
                break;
        }
    });
}
