const findBtn = document.getElementById('findBtn');
const inputList = document.getElementById('inputList');
const resultDiv = document.getElementById('result');
let port;

// Load stored input list when popup opens safely
document.addEventListener('DOMContentLoaded', () => {
  if (chrome && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get('ulInputList', (data) => {
      if (data.ulInputList) {
        inputList.value = data.ulInputList;
      }
    });
  } else {
    console.warn('chrome.storage.local not available');
  }
});

// Save input to storage on change
inputList.addEventListener('input', () => {
  if (chrome && chrome.storage && chrome.storage.local) {
    chrome.storage.local.set({ ulInputList: inputList.value });
  }
});

// Setup port and inject content script
async function setupPort() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id) {
    resultDiv.textContent = 'No active tab found.';
    return null;
  }

  try {
    await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js'],
    });

    port = chrome.tabs.connect(tab.id, { name: 'ulFinder' });

    port.onDisconnect.addListener(() => {
      try {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: () => {
            document.querySelectorAll('ul li').forEach(li => {
              li.textContent = li.textContent;
              li.style.backgroundColor = '';
              li.style.color = '';
            });
          }
        });
      } catch { }
    });

    return tab.id;
  } catch (e) {
    resultDiv.textContent = 'Error injecting content script or connecting: ' + e.message;
    return null;
  }
}

const clearBtn = document.getElementById('clearBtn');

clearBtn.addEventListener('click', () => {
  inputList.value = '';
  resultDiv.textContent = '';
  if (chrome && chrome.storage && chrome.storage.local) {
    chrome.storage.local.remove('ulInputList');
  }
});

// Find button handler
findBtn.addEventListener('click', async () => {
  const text = inputList.value.trim();
  if (!text) {
    resultDiv.textContent = 'Please enter some list items.';
    return;
  }

  if (chrome && chrome.storage && chrome.storage.local) {
    chrome.storage.local.set({ ulInputList: text });
  }

  const tabId = await setupPort();
  if (!tabId) return;

  try {
    const response = await chrome.scripting.executeScript({
      target: { tabId },
      func: (inputText) => {
        // Reset highlights
        document.querySelectorAll('ul li').forEach(li => {
          li.textContent = li.textContent;
          li.style.backgroundColor = '';
          li.style.color = '';
        });

        // Prepare input lines
        const inputItems = inputText
          .split('\n')
          .map(item => item.trim().replace(/^[-*·\u2022]\s*/, ''))
          .filter(item => item.length > 0);

        const uls = document.querySelectorAll('ul');
        const matches = [];

        uls.forEach(ul => {
          const liElements = Array.from(ul.querySelectorAll('li'));
          const liTexts = liElements.map(li => li.textContent.trim());
          const matchedItems = inputItems.filter(inputItem => liTexts.includes(inputItem));

          if (matchedItems.length > 0) {
            matches.push(ul);

            liElements.forEach(li => {
              const text = li.textContent.trim();
              li.innerHTML = ''; // Clear existing content

              const span = document.createElement('span');
              span.style.backgroundColor = matchedItems.includes(text) ? '#ccffcc' : '#ffcccc';
              span.style.color = matchedItems.includes(text) ? 'green' : 'red';
              span.style.padding = '2px';
              span.style.borderRadius = '4px';
              span.textContent = text;

              const img = document.createElement('img');
              img.src = matchedItems.includes(text)
                ? 'https://cdn-icons-png.flaticon.com/512/190/190411.png'
                : 'https://cdn-icons-png.flaticon.com/512/1828/1828843.png';
              img.style.width = '16px';
              img.style.height = '16px';
              img.style.marginLeft = '4px';
              img.style.verticalAlign = 'middle';

              span.appendChild(img);
              li.appendChild(span);
            });
          }
        });

        if (matches.length > 0) {
          matches[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        return matches.length;
      },
      args: [text],
    });

    const count = response[0]?.result ?? 0;
    resultDiv.textContent = count === 0 ? 'Not Found ul list' : 'Found ul list.';
  } catch (e) {
    resultDiv.textContent = 'Error: ' + e.message;
  }
});
