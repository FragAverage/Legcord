/// <reference path="../../../node_modules/@uwu/shelter-defs/dist/shelter-defs/rootdefs.d.ts" />
const {
    util: { log },
    flux: { dispatcher },
} = shelter;
const titlebarOverlayHTML = `<nav class="titlebar">
          <div class="window-title" id="window-title"></div>
        </nav>`;

const titlebarNavControls = `
          <div id="window-controls-container">
              <div id="spacer"></div>
              <div id="minimize"><div id="minimize-icon"></div></div>
              <div id="maximize"><div id="maximize-icon"></div></div>
              <div id="quit"><div id="quit-icon"></div></div>
          </div>
`;

const settings = window.relay.settings.getConfig();

function injectButtonControls() {
    const elem = document.createElement("div");
    elem.innerHTML = titlebarNavControls;
    elem.id = "relayNavControls";
    document.body.append(elem);
    const minimize = document.getElementById("minimize");
    const maximize = document.getElementById("maximize");
    const quit = document.getElementById("quit");

    minimize!.addEventListener("click", () => {
        window.relay.window.minimize();
    });

    maximize!.addEventListener("click", () => {
        if (window.relay.window.maximized() === true) {
            window.relay.window.unmaximize();
            document.body.removeAttribute("isMaximized");
        } else if (window.relay.window.isNormal() === true) {
            window.relay.window.maximize();
        }
    });
    const minimizeToTray = settings.minimizeToTray;
    quit!.addEventListener("click", () => {
        if (minimizeToTray === true) {
            window.relay.window.hide();
        } else if (minimizeToTray === false) {
            window.relay.window.quit();
        }
    });
}

function layerPush(payload: { type: string; component: string }) {
    console.log(payload.component);
    if (payload.component === "USER_SETTINGS") {
        const elem = document.createElement("div");
        elem.innerHTML = titlebarOverlayHTML;
        elem.id = "relayTitlebar";
        document.body.prepend(elem);
    }
}

function layerPop() {
    console.log("pop!");
    document.getElementById("relayTitlebar")?.remove();
}

export function onLoad() {
    log("Relay Titlebar Controller");
    switch (settings.windowStyle) {
        case "default":
            document.body.setAttribute("customTitlebar", "");
            injectButtonControls();
            break;
        case "overlay":
            document.body.setAttribute("customTitlebar", "");
            dispatcher.subscribe("LAYER_PUSH", layerPush);
            dispatcher.subscribe("LAYER_POP", layerPop);
            break;
        default:
            log("Unsupported window style");
    }
}

export function onUnload() {
    dispatcher.unsubscribe("LAYER_PUSH", layerPush);
    dispatcher.unsubscribe("LAYER_POP", layerPop);
}
