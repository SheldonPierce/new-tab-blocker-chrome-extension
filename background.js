let blockTabs = false;

// load saved switch state on startup
chrome.storage.sync.get("switchState", function(data){
    blockTabs = data.switchState || false;
});

// Listen for messages from the popup script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if(message.action === "toggleBlock") {
        blockTabs = message.state;
    }
});

// Listen for new tab creation and prevent it if blocking is enabled
chrome.tabs.onCreated.addListener((tab) => {
    if(blockTabs){
        chrome.tabs.remove(tab.id); // close the newly opened tab
    }
});