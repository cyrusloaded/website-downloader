const puppeteer = require("puppeteer");
const fs = require("fs");

(async () => {
  try {
    const url = "https://drarielrositaking.com/";
    const browser = await puppeteer.launch({
      headless: true,
      executablePath:
        "C:\\Users\\user\\AppData\\Local\\Google\\Chrome\\Application\\chrome.exe", // Update if needed
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.goto(url, {waitUntil: "networkidle0", timeout: 0});

    const html = await page.content();
    fs.writeFileSync("downloaded_page.html", html);
    console.log("✅ Page downloaded successfully!");

    await browser.close();
  } catch (error) {
    console.error("❌ Error occurred:", error);
  }
})();
