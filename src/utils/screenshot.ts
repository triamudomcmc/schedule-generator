import chromium from "@sparticuz/chromium"
import puppeteer from "puppeteer-core"

const localChromePath =
  process.env.CHROME_EXECUTABLE_PATH ??
  {
    win32: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    darwin: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    linux: "/usr/bin/google-chrome",
  }[process.platform as string]

export default async function screenshot(url: string, width: number = 2388, height: number = 1768) {
  const isVercel = process.env.VERCEL === "1"

  const browser = await puppeteer.launch({
    args: isVercel ? chromium.args : ["--no-sandbox"],
    defaultViewport: { width, height },
    executablePath: isVercel
      ? await chromium.executablePath()
      : localChromePath,
    headless: true,
  })
  const page = await browser.newPage()
  await page.goto(url, { waitUntil: "networkidle2" })
  return await page.screenshot({ type: "jpeg" })
}
