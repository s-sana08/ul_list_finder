# 🔍 UL List Finder – Chrome Extension

## 📌 Overview

**UL List Finder** is a simple and lightweight Chrome extension that helps you find `<ul>` (unordered list) elements on any webpage based on your input. It’s useful for developers, testers, and anyone exploring webpage structure.

---

## ✨ Features

* 🔎 Detects `<ul>` elements on the current webpage
* 🎯 Matches lists based on user input
* ⚡ Fast and easy to use
* 🌐 Works across all websites

---

## 🚀 Installation

### Install from Source (Developer Mode)

1. Clone this repository:

   ```bash
   git clone https://github.com/s-sana08/ul_list_finder.git
   ```
2. Open Chrome and go to:

   ```
   chrome://extensions/
   ```
3. Enable **Developer Mode** (top right)
4. Click **Load unpacked**
5. Select the project folder

---

## 🛠️ Usage

1. Open any webpage
2. Click on the **UL List Finder** extension icon
3. Enter your list input (if applicable)
4. View matched `<ul>` elements instantly

---

## 📂 Project Structure

```
ul-list-finder/
│── manifest.json
│── popup.html
│── popup.js
│── content.js
│── icon.png
│── Cat.png
│── README.md
│── LICENSE
```

---

## ⚙️ Permissions

This extension uses the following permissions:

* **activeTab** → Access the currently active tab to scan for `<ul>` elements
* **scripting** → Execute scripts to analyze and interact with the webpage
* **storage** → Store user input or extension-related data locally

### 🌐 Host Access

* `<all_urls>` → Allows the extension to run on all websites

---

## 🧪 How It Works

The extension injects a content script into the current webpage and scans the DOM to find `<ul>` elements. It then compares them with user input and displays matching results.

---

## 📌 Future Improvements

* Support for `<ol>` and other HTML elements
* Export results
* Improved UI/UX
* Advanced filtering options

---

## 🤝 Contributing

Contributions are welcome!
Feel free to fork this repository and submit a pull request.

---

## 🐛 Issues

If you find bugs or have suggestions, open an issue in this repository.

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Shaikh Sana**
GitHub: https://github.com/s-sana08
