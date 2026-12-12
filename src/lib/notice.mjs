export function notify(message) { window.dispatchEvent(new CustomEvent("pl-notice",{detail:message})); }
