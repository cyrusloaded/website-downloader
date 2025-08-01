# Copilot Instructions for website-downloader

## Project Overview
- This is a simple Node.js project for downloading and saving the HTML content of a web page using Puppeteer.
- The main script is `scrape.js`, which launches a headless browser, navigates to a specified URL, and writes the page HTML to `downloaded_page.html`.

## Key Files
- `scrape.js`: Main entry point. Contains all scraping logic.
- `downloaded_page.html`: Output file containing the downloaded HTML.
- `package.json`: Declares dependencies (notably `puppeteer`).

## Developer Workflows
- **Install dependencies:**
  ```powershell
  npm install
  ```
- **Run the scraper:**
  ```powershell
  node scrape.js
  ```
- No build step or test suite is present.

## Puppeteer Usage
- The script uses Puppeteer to launch a browser. By default, it attempts to use a system Chrome installation via the `executablePath` option. If Chrome is not found, update the path or let Puppeteer use its bundled Chromium by removing the `executablePath` option.
- Headless mode is enabled by default.
- The script disables sandboxing for compatibility on Windows.

## Project Conventions
- All scraping logic is in a single file (`scrape.js`).
- Output is always written to `downloaded_page.html` in the project root.
- No custom error handling or logging beyond a simple console error.
- No configuration files or environment variable usage.

## External Dependencies
- [puppeteer](https://pptr.dev/): Used for browser automation and scraping.
- [fs](https://nodejs.org/api/fs.html): Used for file writing.

## Example Pattern
```js
const browser = await puppeteer.launch({
  headless: true,
  executablePath: "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
});
```

## Integration Points
- No API endpoints, database, or external service integration beyond HTTP requests made by Puppeteer.

## How to Extend
- To scrape additional data, add logic after `await page.goto(...)` in `scrape.js`.
- To change the target URL, update the `url` variable in `scrape.js`.

---

If any conventions or workflows are unclear, please provide feedback for further clarification or expansion.
