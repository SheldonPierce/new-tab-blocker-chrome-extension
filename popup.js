document.addEventListener("DOMContentLoaded", function () {
    let toggleSwitch = document.getElementById("toggleSwitch");

    // Load saved state
    chrome.storage.sync.get("switchState", function (data) {
        toggleSwitch.checked = data.switchState || false;
    });

    // Save state and notify background script when toggled
    toggleSwitch.addEventListener("change", function () {
        chrome.storage.sync.set({ "switchState": toggleSwitch.checked });

        chrome.runtime.sendMessage({ action: "toggleBlock", state: toggleSwitch.checked });
    });
});