const {
    util: { log },
    flux: { dispatcher },
} = shelter;

function track(payload: { event: string; properties: { enabled: string } }) {
    if (payload.event === "join_voice_channel") {
        window.relay.power.setPowerSaving(true);
    } else if (payload.event === "leave_voice_channel") {
        window.relay.power.setPowerSaving(false);
    }
}

export function onLoad() {
    const settings = window.relay.settings.getConfig();
    if (!settings.blockPowerSavingInVoiceChat) return;
    log("Relay Power Integration");
    dispatcher.subscribe("TRACK", track);
}
