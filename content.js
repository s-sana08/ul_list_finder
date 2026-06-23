chrome.runtime.onConnect.addListener((port) => {
  if (port.name === "ulFinder") {
    port.onDisconnect.addListener(() => {
      // Cleanup highlights when popup closes
      document.querySelectorAll("ul li").forEach(li => {
        // Restore plain text only (removes <span> and <img>)
        li.textContent = li.textContent; 
        li.style.backgroundColor = "";
        li.style.color = "";
      });
    });
  }
});
