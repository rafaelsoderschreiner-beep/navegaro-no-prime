const express = require("express");
const puppeteer = require("puppeteer");

const app = express();

app.get("/", async (req, res) => {
  const url = req.query.url;

  if (!url) return res.send("URL inválida");

  const browser = await puppeteer.launch({
    headless: true
  });

  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle2" });

  const content = await page.content();
  await browser.close();

  res.send(content);
});

app.listen(3000, () => {
  console.log("Motor Fúria ativo na porta 3000");
});
