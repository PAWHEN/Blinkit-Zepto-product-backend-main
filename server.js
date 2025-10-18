// // const express = require("express");
// // const puppeteer = require("puppeteer");
// // const bodyParser = require("body-parser");

// // const app = express();
// // const port = process.env.PORT || 3000; // Use Render's provided port

// // const cors = require("cors");
// // app.use(cors()); // Allow all origins
// // app.use(bodyParser.json());
// // app.use(express.static("public"));

// // // Global sleep function
// // const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));



// // async function scrapeBigBasket(location, product) {
// //   const browser = await puppeteer.launch({
// //     headless: false,
// //     args: ['--no-sandbox', '--disable-setuid-sandbox']
// //   });
// //   const page = await browser.newPage();
// //   await page.setViewport({ width: 850, height: 650 });
// //   await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.131 Safari/537.36");

// //   // 1. Navigate to BigBasket homepage.
// //   await page.goto("https://www.bigbasket.com/", { waitUntil: "networkidle2" });
// //   await sleep(1500);

// //   // 2. Close location or popup modal if any (adjust selector as needed)
// //   try {
// //     const closeModalSelector = 'button.close';
// //     await page.waitForSelector(closeModalSelector, { timeout: 5000 });
// //     await page.click(closeModalSelector);
// //     await sleep(1500);
// //   } catch (err) {
// //     console.log("Popup not present, continuing...");
// //   }

// //   // 3. Set location if needed (BigBasket location entry varies by region)
// //   // Optional: You could add the logic to set location similarly to Blinkit if required

// //   // 4. Type product in search box
// //   const searchInputSelector = 'input#input'; // BigBasket uses id=input for search bar
// //   await page.waitForSelector(searchInputSelector, { timeout: 10000 });
// //   await page.click(searchInputSelector);
// //   await page.type(searchInputSelector, product, { delay: 50 });
// //   await page.keyboard.press("Enter");
// //   await sleep(3000); // wait for products to load

// //   // 5. Wait for products grid to appear
// //   const gridSelector = 'div#card_desktop div.col-md-3'; // Grid item container in BigBasket product page
// //   await page.waitForSelector(gridSelector, { timeout: 30000 });
// //   await sleep(1500);

// //   // 6. Extract product details from grid
// //   const bigBasketProducts = await page.evaluate(() => {
// //     const cards = Array.from(document.querySelectorAll('div#card_desktop div.col-md-3'));
// //     return cards.slice(0, 10).map(card => {
// //       const imageElem = card.querySelector('img.prod_img');
// //       const nameElem = card.querySelector('a.qa-product-name');
// //       const weightElem = card.querySelector('span.wgt');
// //       let price = "No price";
// //       const priceElem = card.querySelector('span.discnt-price');
// //       if (priceElem) {
// //         price = priceElem.innerText.trim();
// //       } else {
// //         const mrpElem = card.querySelector('span.mrp');
// //         price = mrpElem ? mrpElem.innerText.trim() : price;
// //       }
// //       return {
// //         name: nameElem ? nameElem.innerText.trim() : "No name",
// //         weight: weightElem ? weightElem.innerText.trim() : "No weight",
// //         price,
// //         image: imageElem ? imageElem.src : ""
// //       };
// //     });
// //   });

// //   await browser.close();
// //   return bigBasketProducts;
// // }






// // // ----------------------
// // // Zepto scraper function
// // // async function scrapeZepto(product) {
// // //   const browser = await puppeteer.launch({
// // //     headless: false,
// // //     args: ['--no-sandbox', '--disable-setuid-sandbox']
// // //   });
// // //   const page = await browser.newPage();
// // //   await page.setViewport({ width: 850, height: 650 });
// // //   await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.131 Safari/537.36");

// // //   await page.goto("https://www.zeptonow.com/", { waitUntil: "networkidle2" });
// // //   const searchAnchorSelector = 'a[aria-label="Search for products"]';
// // //   await page.waitForSelector(searchAnchorSelector, { timeout: 10000 });
// // //   await page.click(searchAnchorSelector);
// // //   await page.waitForNavigation({ waitUntil: "networkidle2" });

// // //   const searchInputSelector = 'input[placeholder*="Search for over"]';
// // //   await page.waitForSelector(searchInputSelector, { timeout: 10000 });
// // //   await page.type(searchInputSelector, product, { delay: 50 });
// // //   await page.keyboard.press("Enter");
// // //   await sleep(2000);

// // //   // Scroll down to trigger lazy loaded products
// // //   for (let i = 0; i < 4; i++) {
// // //     await page.keyboard.press("End");
// // //     await sleep(2000);
// // //   }

// // //   // Select product cards by checking anchors that have "ADD" within them
// // // const zeptoProducts = await page.evaluate(() => {
// // //     // Select all product card anchor links (modify if needed by inspecting the grid parent in Zepto for higher precision)
// // //     const productLinks = Array.from(document.querySelectorAll('a[href*="/p/"]'));
// // //     return productLinks.slice(0, 10).map(card => {
// // //         // Extract image
// // //         const imgElem = card.querySelector('img');
// // //         const image = imgElem ? imgElem.src : '';
// // //         // Extract price
// // //         const priceMatch = card.innerText.match(/₹\s?\d+/);
// // //         const price = priceMatch ? priceMatch[0] : "No price";
// // //         // Extract name: fallback to the text before first line-break or heading
// // //         const nameElem = card.querySelector('div[class*="ProductName"], div[class*="c0whg"]');
// // //         const name = nameElem ? nameElem.innerText.trim() : card.innerText.split('\n')[0] || "No name";
// // //         // Extract weight/quantity if present (regex fallback)
// // //         const weightMatch = card.innerText.match(/\d+\s*[gkmlGML]/i);
// // //         const weight = weightMatch ? weightMatch[0] : "";

// // //         return { name, price, image, weight };
// // //     });
// // // });

// // //   await browser.close();
// // //   return zeptoProducts;
// // // }

// // // ----------------------
// // // Blinkit scraper function
// // async function scrapeBlinkit(location, product) {
// //   const browser = await puppeteer.launch({
// //     headless: false,
// //     args: ['--no-sandbox', '--disable-setuid-sandbox']
// //   });
// //   const page = await browser.newPage();
// //   await page.setViewport({ width: 850, height: 650 });
// //   await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.131 Safari/537.36");

// //   // 1. Navigate to Blinkit homepage.
// //   await page.goto("https://blinkit.com/", { waitUntil: "networkidle2" });
// //   await sleep(1500);

// //   // 2. Close the initial slider if present.
// //   const closeSliderSelector = 'div.DownloadAppModal__BackButtonIcon-sc-1wef47t-14';
// //   try {
// //     await page.waitForSelector(closeSliderSelector, { timeout: 5000 });
// //     await page.click(closeSliderSelector);
// //     await sleep(1500);
// //   } catch (err) {
// //     console.log("Slider not present, continuing...");
// //   }

// //   // 3. Click "Select manually" in the location modal.
// //   const selectManuallySelector = 'div.GetLocationModal__SelectManually-sc-jc7b49-7';
// //   await page.waitForSelector(selectManuallySelector, { timeout: 10000 });
// //   await page.click(selectManuallySelector);
// //   await sleep(1500);

// //   // 4. Type the saved location into the location input.
// //   const locationInputSelector = 'input[name="select-locality"][placeholder="search delivery location"]';
// //   await page.waitForSelector(locationInputSelector, { timeout: 10000 });
// //   await page.click(locationInputSelector);
// //   await page.type(locationInputSelector, location, { delay: 50 });
// //   // Remove last two characters to trigger suggestions.
// //   await sleep(1000);
// //   await page.keyboard.press("Backspace");
// //   await page.keyboard.press("Backspace");
// //   await sleep(1500);

// //   // 5. Click the first address result.
// //   const addressResultSelector = 'div.LocationSearchList__LocationListContainer-sc-93rfr7-0.lcVvPT';
// //   await page.waitForSelector(addressResultSelector, { timeout: 10000 });
// //   await page.click(`${addressResultSelector} > div`);
// //   await sleep(1500);

// //   // (Skipping the confirm button step as per your updated request)

// //   // 6. Click the search bar's animation wrapper to open the modal search.
// //   await page.goto("https://blinkit.com/s/", { waitUntil: "networkidle2" });
// //   await sleep(1500);

// //   // 7. Wait for the modal search input to appear, then type the product query.
// //   const searchInputSelector = 'input[placeholder*="Search"]';
// //   await page.waitForSelector(searchInputSelector, { timeout: 10000 });
// //   await page.type(searchInputSelector, product, { delay: 50 });
// //   await page.keyboard.press("Enter");
// //   await sleep(2000);

// //   // 8. Wait for the product grid to load.
// //   const gridSelector = 'div[data-pf="reset"][style*="grid-column: span 6"]';
// //   await page.waitForSelector(gridSelector, { timeout: 30000 });
// //   await sleep(1500);

// //   // 9. Extract details from the first 10 product cards.
// //   const blinkitProducts = await page.evaluate(() => {
// //     const cards = Array.from(document.querySelectorAll('div[data-pf="reset"][style*="grid-column: span 6"]'));
// //     return cards.slice(0, 10).map(card => {
// //       const imageElem = card.querySelector('div.tw-overflow-hidden img');
// //       const nameElem = card.querySelector('div.tw-text-300.tw-font-semibold.tw-line-clamp-2') ||
// //                        card.querySelector('div.Product__UpdatedTitle-sc-11dk8zk-9');
// //       const weightElem = card.querySelector('div.tw-text-200.tw-font-medium.tw-line-clamp-1');
// //       let price = "No price";
// //       const priceDivs = Array.from(card.querySelectorAll('div.tw-text-200.tw-font-semibold'));
// //       for (let div of priceDivs) {
// //         const text = div.innerText.trim();
// //         if (text.startsWith("₹")) {
// //           price = text;
// //           break;
// //         }
// //       }
// //       return {
// //         name: nameElem ? nameElem.innerText.trim() : "No name",
// //         weight: weightElem ? weightElem.innerText.trim() : "No weight",
// //         price,
// //         image: imageElem ? imageElem.src : ""
// //       };
// //     });
// //   });

// //   await browser.close();
// //   return blinkitProducts;
// // }

// // // ----------------------
// // // Merged endpoint: /search-all
// // // app.post("/search-all", async (req, res) => {
// // //   let { location, product } = req.body;
// // //   if (!product) {
// // //     return res.status(400).json({ error: "Product is required" });
// // //   }
// // //   try {
// // //     const [zeptoResults, blinkitResults] = await Promise.all([
// // //       scrapeZepto(product),
// // //       scrapeBlinkit(location, product)
// // //     ]);
// // //     res.json({ zepto: zeptoResults, blinkit: blinkitResults });
// // //   } catch (error) {
// // //     console.error("Error in merged scraping:", error);
// // //     res.status(500).json({ error: "Failed to scrape data", details: error.toString() });
// // //   }
// // // });

// // // app.listen(port, () => {
// // //   console.log(`Server running at http://localhost:${port}`);
// // // });


// // app.post("/search-all", async (req, res) => {
// //   let { location, product } = req.body;
// //   if (!product) {
// //     return res.status(400).json({ error: "Product is required" });
// //   }
// //   try {
// //     const [bigBasketResults, blinkitResults] = await Promise.all([
// //       scrapeBigBasket(location, product),
// //       scrapeBlinkit(location, product)
// //     ]);
// //     res.json({ bigbasket: bigBasketResults, blinkit: blinkitResults });
// //   } catch (error) {
// //     console.error("Error in merged scraping:", error);
// //     res.status(500).json({ error: "Failed to scrape data", details: error.toString() });
// //   }
// // });
// // app.listen(port, () => {
// //   console.log(`Server running at http://localhost:${port}`);
// //  });





// const express = require("express");
// const puppeteerExtra = require('puppeteer-extra');
// const StealthPlugin = require('puppeteer-extra-plugin-stealth');
// const bodyParser = require("body-parser");
// const cors = require("cors");

// puppeteerExtra.use(StealthPlugin());

// const app = express();
// const port = process.env.PORT || 3000;

// app.use(cors());
// app.use(bodyParser.json());
// app.use(express.static("public"));

// const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));


// const puppeteer = require('puppeteer');

// async function scrapeJioMart(product) {
//   const browser = await puppeteer.launch({ headless: false });
//   const page = await browser.newPage();

//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');

//   // Navigate to Jiomart homepage
//   await page.goto('https://www.jiomart.com/', { waitUntil: 'networkidle2' });
//   await page.waitForTimeout(1500);

//   // Search for product
//   const searchInputSelector = 'input[name="search"]';
//   await page.waitForSelector(searchInputSelector, { timeout: 10000 });
//   await page.click(searchInputSelector);
//   await page.type(searchInputSelector, product, { delay: 50 });
//   await page.keyboard.press('Enter');
//   await page.waitForTimeout(2500);

//   // Wait for product grid/cards
//   const cardSelector = 'div.plp-card-container';
//   await page.waitForSelector(cardSelector, { timeout: 10000 });

//   // Scrape product details
//   const products = await page.evaluate(() => {
//     const cards = Array.from(document.querySelectorAll('div.plp-card-container'));
//     return cards.slice(0, 10).map(card => {
//       const image = card.querySelector('.plp-card-image-wrapper img')?.src || '';
//       const name = card.querySelector('.plp-card-details-wrapper .plp-card-title')?.innerText || 'No name';
//       const price = card.querySelector('.plp-card-details-wrapper .plp-card-price')?.innerText || 'No price';
//       // Jiomart sometimes shows ratings, check for it (e.g., stars or counts)
//       const rating = card.querySelector('.plp-card-rating')?.innerText || '';
//       return { name, price, image, rating };
//     });
//   });

//   await browser.close();
//   return products;
// }









// // async function scrapeBlinkit(location, product) {
// //   const browser = await puppeteerExtra.launch({
// //     headless: false,
// //     args: ['--no-sandbox', '--disable-setuid-sandbox'],
// //   });
// //   const page = await browser.newPage();
// //   await page.setViewport({ width: 850, height: 650 });
// //   await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.131 Safari/537.36");

// //   // Blinkit scraping logic similar to your code
// //   // 1. Navigate to Blinkit homepage.
// //   await page.goto("https://blinkit.com/", { waitUntil: "networkidle2" });
// //   await sleep(1500);

// //   // 2. Close initial slider if present
// //   try {
// //     const closeSliderSelector = 'div.DownloadAppModal__BackButtonIcon-sc-1wef47t-14';
// //     await page.waitForSelector(closeSliderSelector, { timeout: 5000 });
// //     await page.click(closeSliderSelector);
// //     await sleep(1500);
// //   } catch {
// //     console.log("Slider not present, continuing...");
// //   }

// //   // 3. Select manually location modal
// //   const selectManuallySelector = 'div.GetLocationModal__SelectManually-sc-jc7b49-7';
// //   await page.waitForSelector(selectManuallySelector, { timeout: 10000 });
// //   await page.click(selectManuallySelector);
// //   await sleep(1500);

// //   // 4. Enter location and select address
// //   const locationInputSelector = 'input[name="select-locality"][placeholder="search delivery location"]';
// //   await page.waitForSelector(locationInputSelector, { timeout: 10000 });
// //   await page.click(locationInputSelector);
// //   await page.type(locationInputSelector, location, { delay: 50 });
// //   await sleep(1000);
// //   await page.keyboard.press("Backspace");
// //   await page.keyboard.press("Backspace");
// //   await sleep(1500);

// //   const addressResultSelector = 'div.LocationSearchList__LocationListContainer-sc-93rfr7-0.lcVvPT';
// //   await page.waitForSelector(addressResultSelector, { timeout: 10000 });
// //   await page.click(`${addressResultSelector} > div`);
// //   await sleep(1500);

// //   // 5. Navigate to search page and do search
// //   await page.goto("https://blinkit.com/s/", { waitUntil: "networkidle2" });
// //   await sleep(1500);

// //   const searchInputSelector = 'input[placeholder*="Search"]';
// //   await page.waitForSelector(searchInputSelector, {timeout:10000});
// //   await page.type(searchInputSelector, product, { delay: 50 });
// //   await page.keyboard.press("Enter");
// //   await sleep(2000);

// //   // 6. Wait for product grid and extract products details
// //   const gridSelector = 'div[data-pf="reset"][style*="grid-column: span 6"]';
// //   await page.waitForSelector(gridSelector, { timeout: 30000 });
// //   await sleep(1500);

// //   const blinkitProducts = await page.evaluate(() => {
// //     const cards = Array.from(document.querySelectorAll('div[data-pf="reset"][style*="grid-column: span 6"]'));
// //     return cards.slice(0, 10).map(card => {
// //       const imageElem = card.querySelector('div.tw-overflow-hidden img');
// //       const nameElem = card.querySelector('div.tw-text-300.tw-font-semibold.tw-line-clamp-2') || card.querySelector('div.Product__UpdatedTitle-sc-11dk8zk-9');
// //       const weightElem = card.querySelector('div.tw-text-200.tw-font-medium.tw-line-clamp-1');
// //       let price = "No price";
// //       const priceDivs = Array.from(card.querySelectorAll('div.tw-text-200.tw-font-semibold'));
// //       for (let div of priceDivs) {
// //         const text = div.innerText.trim();
// //         if (text.startsWith("₹")) {
// //           price = text;
// //           break;
// //         }
// //       }
// //       return {
// //         name: nameElem ? nameElem.innerText.trim() : "No name",
// //         weight: weightElem ? weightElem.innerText.trim() : "No weight",
// //         price,
// //         image: imageElem ? imageElem.src : ""
// //       };
// //     });
// //   });

// //   await browser.close();
// //   return blinkitProducts;
// // }

// // async function scrapeBigBasket(location, product) {
// //   const browser = await puppeteerExtra.launch({
// //     headless: false,
// //     args: ['--no-sandbox', '--disable-setuid-sandbox']
// //   });
// //   const page = await browser.newPage();

// //   await page.setViewport({ width: 850, height: 650 });
// //   await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');

// //   await page.goto('https://www.bigbasket.com/', { waitUntil: 'networkidle2' });
// //   await sleep(1500);

// //   // Close modal if appears
// //   try {
// //     const closeModalBtn = 'button.close';
// //     await page.waitForSelector(closeModalBtn, { timeout: 5000 });
// //     await page.click(closeModalBtn);
// //     await sleep(1500);
// //   } catch (e) {
// //     console.log('No modal to close');
// //   }

// //   // Use placeholder-based selector for the search input
// //   const searchBoxSelector = 'input[placeholder="Search for Products..."]';
// //   await page.waitForSelector(searchBoxSelector, { timeout: 15000 });
// //   await page.click(searchBoxSelector);
// //   await page.type(searchBoxSelector, product, { delay: 50 });
// //   await page.keyboard.press('Enter');
// //   await sleep(3000);

// //   // Wait for product cards, you may need to update this selector as well
// //   const productGridSelector = 'div#card_desktop div.col-md-3';
// //   await page.waitForSelector(productGridSelector, { timeout: 30000 });
// //   await sleep(1500);

// //   const products = await page.evaluate(() => {
// //     const items = Array.from(document.querySelectorAll('div#card_desktop div.col-md-3'));
// //     return items.slice(0, 10).map(item => {
// //       const image = item.querySelector('img')?.src || '';
// //       const name = item.querySelector('a')?.innerText.trim() || 'No name';
// //       const weight = item.querySelector('span.wgt')?.innerText.trim() || 'No weight';
// //       let price = 'No price';
// //       const priceElem = item.querySelector('span.discnt-price');
// //       if (priceElem) price = priceElem.innerText.trim();
// //       else {
// //         const mrpElem = item.querySelector('span.mrp');
// //         if (mrpElem) price = mrpElem.innerText.trim();
// //       }
// //       return { name, weight, price, image };
// //     });
// //   });

// //   await browser.close();
// //   return products;
// // }




// async function scrapeBigBasket(location, product) {
//   const browser = await puppeteerExtra.launch({
//     headless: false,
//     args: ['--no-sandbox', '--disable-setuid-sandbox']
//   });
//   const page = await browser.newPage();

//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');

//   await page.goto('https://www.bigbasket.com/', { waitUntil: 'networkidle2' });
//   await sleep(1500);

//   try {
//     await page.waitForSelector('button.close', { timeout: 5000 });
//     await page.click('button.close');
//     await sleep(500);
//   } catch (e) {}

//   // Search box (use placeholder selector as previously discussed)
//   const searchInputSelector = 'input[placeholder="Search for Products..."]';
//   await page.waitForSelector(searchInputSelector, { timeout: 15000 });
//   await page.click(searchInputSelector);
//   await page.type(searchInputSelector, product, { delay: 50 });
//   await page.keyboard.press('Enter');
//   await sleep(3000);

//   // Wait for new products grid after search
//   await page.waitForSelector('ul.grid-cols-9 li', { timeout: 20000 });

//   const products = await page.evaluate(() => {
//     const items = Array.from(document.querySelectorAll('ul.grid-cols-9 > li'));
//     return items.slice(0, 10).map(item => {
//       const name = item.querySelector('h3')?.innerText || 'No name';
//       const image = item.querySelector('img')?.src || '';
//       const price = item.innerText.match(/₹\s?\d+(\.\d+)?/)?.[0] || 'No price';
//       const weight = item.innerText.match(/\d+\s*[gkmlGML]/i)?.[0] || '';
//       return { name, weight, price, image };
//     });
//   });

//   await browser.close();
//   return products;
// }








// app.post("/search-all", async (req, res) => {
//   let { location, product } = req.body;
//   if (!product) {
//     return res.status(400).json({ error: "Product is required" });
//   }
//   try {
//     const [bigBasketResults, jiomartResults] = await Promise.all([
//       scrapeBigBasket(location, product),
//       scrapeJioMart(location, product)
//     ]);
//     res.json({ bigbasket: bigBasketResults, jiomart: jiomartResults });
//   } catch (error) {
//     console.error("Error in merged scraping:", error);
//     res.status(500).json({ error: "Failed to scrape data", details: error.toString() });
//   }
// });

// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`);
// });




// const express = require("express");
// const puppeteerExtra = require('puppeteer-extra');
// const StealthPlugin = require('puppeteer-extra-plugin-stealth');
// const bodyParser = require("body-parser");
// const cors = require("cors");

// puppeteerExtra.use(StealthPlugin());

// const app = express();
// const port = process.env.PORT || 3000;

// app.use(cors());
// app.use(bodyParser.json());
// app.use(express.static("public"));

// const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// // ----------- BigBasket SCRAPER -----------
// async function scrapeBigBasket(location, product) {
//   const browser = await puppeteerExtra.launch({
//     headless: false,
//     args: ['--no-sandbox', '--disable-setuid-sandbox']
//   });
//   const page = await browser.newPage();
//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');

//   await page.goto('https://www.bigbasket.com/', { waitUntil: 'networkidle2' });
//   await sleep(1500);
//   try {
//     await page.waitForSelector('button.close', { timeout: 5000 });
//     await page.click('button.close');
//     await sleep(500);
//   } catch (e) {}

//   // Use placeholder-based selector for the search input
//   const searchInputSelector = 'input[placeholder="Search for Products..."]';
//   await page.waitForSelector(searchInputSelector, { timeout: 15000 });
//   await page.click(searchInputSelector);
//   await page.type(searchInputSelector, product, { delay: 50 });
//   await page.keyboard.press('Enter');
//   await sleep(3000);

//   // Wait for product grid - update selector if site changes!
//   await page.waitForSelector('ul.grid-cols-9 li', { timeout: 20000 });

//   // Extract product details
//   const products = await page.evaluate(() => {
//     const items = Array.from(document.querySelectorAll('ul.grid-cols-9 > li'));
//     return items.slice(0, 10).map(item => {
//       const name = item.querySelector('h3')?.innerText || 'No name';
//       const image = item.querySelector('img')?.src || '';
//       const price = item.innerText.match(/₹\s?\d+(\.\d+)?/)?.[0] || 'No price';
//       const weight = item.innerText.match(/\d+\s*[gkmlGML]/i)?.[0] || '';
//       const ratingElem = item.querySelector('div[class*="ReviewsAndRatings"] span');
//       const rating = ratingElem ? ratingElem.innerText.trim() : '-';
//       return { name, weight, price, image, rating };
//     });
//   });

//   await browser.close();
//   return products;
// }

// // ----------- Jiomart SCRAPER -----------
// async function scrapeJioMart(location, product) {
//   const browser = await puppeteerExtra.launch({ headless: false });
//   const page = await browser.newPage();
//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');

//   await page.goto('https://www.jiomart.com/', { waitUntil: 'networkidle2' });
//   await sleep(1500);

//   // Location box (if present, this demo attempts to set; update selectors if you need exact location input)
//   try {
//     const locSelector = 'input[placeholder*="Enter your location"]';
//     await page.waitForSelector(locSelector, { timeout: 5000 });
//     await page.click(locSelector);
//     await page.type(locSelector, location, { delay: 25 });
//     await page.keyboard.press('Enter');
//     await sleep(1200);
//   } catch (err) {
//     // Silent if not present, Jiomart often recommends based on browser location
//   }

//   // Search for product
//   const searchInputSelector = 'input[name="search"]';
//   await page.waitForSelector(searchInputSelector, { timeout: 10000 });
//   await page.click(searchInputSelector);
//   await page.type(searchInputSelector, product, { delay: 50 });
//   await page.keyboard.press('Enter');
//   await sleep(2500);

//   // Wait for product grid/cards
//   const cardSelector = 'div.plp-card-container';
//   await page.waitForSelector(cardSelector, { timeout: 10000 });

//   // Scrape product details
//   const products = await page.evaluate(() => {
//     const cards = Array.from(document.querySelectorAll('div.plp-card-container'));
//     return cards.slice(0, 10).map(card => {
//       const image = card.querySelector('.plp-card-image-wrapper img')?.src || '';
//       const name = card.querySelector('.plp-card-details-wrapper .plp-card-title')?.innerText || 'No name';
//       const price = card.querySelector('.plp-card-details-wrapper .plp-card-price')?.innerText || 'No price';
//       // Jiomart rating element
//       const rating = card.querySelector('.plp-card-rating')?.innerText || '-';
//       // Add weight/variant details if available
//       const weight = card.querySelector('.plp-card-details-wrapper .plp-card-variant')?.innerText || '';
//       return { name, price, image, rating, weight };
//     });
//   });

//   await browser.close();
//   return products;
// }

// app.post("/search-all", async (req, res) => {
//   let { location, product } = req.body;
//   if (!product) {
//     return res.status(400).json({ error: "Product is required" });
//   }
//   try {
//     const [bigBasketResults, jiomartResults] = await Promise.all([
//       scrapeBigBasket(location, product),
//       scrapeJioMart(location, product)
//     ]);
//     res.json({ bigbasket: bigBasketResults, jiomart: jiomartResults });
//   } catch (error) {
//     console.error("Error in merged scraping:", error);
//     res.status(500).json({ error: "Failed to scrape data", details: error.toString() });
//   }
// });

// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`);
// });







// const express = require("express");
// const puppeteerExtra = require("puppeteer-extra");
// const StealthPlugin = require("puppeteer-extra-plugin-stealth");
// const bodyParser = require("body-parser");
// const cors = require("cors");

// puppeteerExtra.use(StealthPlugin());

// const app = express();
// const port = process.env.PORT || 3000;

// app.use(cors());
// app.use(bodyParser.json());
// app.use(express.static("public"));

// const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// // ----------- BigBasket SCRAPER -----------
// async function scrapeBigBasket(location, product) {
//   const browser = await puppeteerExtra.launch({
//     headless: false,
//     args: ["--no-sandbox", "--disable-setuid-sandbox"]
//   });
//   const page = await browser.newPage();
//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36");

//   await page.goto("https://www.bigbasket.com/", { waitUntil: "networkidle2" });
//   await sleep(1500);
//   try {
//     await page.waitForSelector("button.close", { timeout: 5000 });
//     await page.click("button.close");
//     await sleep(500);
//   } catch (e) {}

//   const searchInputSelector = 'input[placeholder="Search for Products..."]';
//   await page.waitForSelector(searchInputSelector, { timeout: 15000 });
//   await page.click(searchInputSelector);
//   await page.type(searchInputSelector, product, { delay: 50 });
//   await page.keyboard.press("Enter");
//   await sleep(3000);

//   await page.waitForSelector("ul.grid-cols-9 li", { timeout: 20000 });

//   // Extract product details, rating and rating count
//   const products = await page.evaluate(() => {
//     const items = Array.from(document.querySelectorAll("ul.grid-cols-9 > li"));
//     return items.slice(0, 10).map(item => {
//       const name = item.querySelector("h3")?.innerText || "No name";
//       const image = item.querySelector("img")?.src || "";
//       const price = item.innerText.match(/₹\s?\d+(\.\d+)?/)?.[0] || "No price";
//       const weight = item.innerText.match(/\d+\s*[gkmlGML]/i)?.[0] || "";
//       let rating = "";
//       let ratingCount = "";
//       const reviewsContainer = item.querySelector('div[class*="ReviewsAndRatings"]');
//       if (reviewsContainer) {
//         // Typical structure: <span>4.3</span> <span>123 Ratings</span>
//         const spans = reviewsContainer.querySelectorAll('span');
//         if (spans.length >= 2) {
//           rating = spans[0].innerText.trim();
//           // Extract number from "123 Ratings"
//           const match = spans[1].innerText.match(/(\d+)\s*Ratings?/i);
//           ratingCount = match ? match[1] : "";
//         }
//       }
//       return { name, weight, price, image, rating, ratingCount };
//     });
//   });

//   await browser.close();
//   return products;
// }

// // ----------- Jiomart SCRAPER -----------
// async function scrapeJioMart(location, product) {
//   const browser = await puppeteerExtra.launch({ headless: false });
//   const page = await browser.newPage();
//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');

//   await page.goto('https://www.jiomart.com/', { waitUntil: 'networkidle2' });
//   await sleep(1500);

//   // Optional location setting, update selectors if region/location needed.
//   try {
//     const locSelector = 'input[placeholder*="Enter your location"]';
//     await page.waitForSelector(locSelector, { timeout: 5000 });
//     await page.click(locSelector);
//     await page.type(locSelector, location, { delay: 25 });
//     await page.keyboard.press('Enter');
//     await sleep(1200);
//   } catch (err) {}

//   const searchInputSelector = 'input[name="search"]';
//   await page.waitForSelector(searchInputSelector, { timeout: 10000 });
//   await page.click(searchInputSelector);
//   await page.type(searchInputSelector, product, { delay: 50 });
//   await page.keyboard.press('Enter');
//   await sleep(2500);

//   const cardSelector = 'div.plp-card-container';
//   await page.waitForSelector(cardSelector, { timeout: 10000 });

//   // Extract product details, rating and rating count (if available)
//   const products = await page.evaluate(() => {
//     const cards = Array.from(document.querySelectorAll('div.plp-card-container'));
//     return cards.slice(0, 10).map(card => {
//       const image = card.querySelector('.plp-card-image-wrapper img')?.src || '';
//       const name = card.querySelector('.plp-card-details-wrapper .plp-card-title')?.innerText || 'No name';
//       const price = card.querySelector('.plp-card-details-wrapper .plp-card-price')?.innerText || 'No price';
//       const weight = card.querySelector('.plp-card-details-wrapper .plp-card-variant')?.innerText || '';
//       let rating = "";
//       let ratingCount = "";
//       // Get rating and (count) from product card
//       const ratingElem = card.querySelector('.plp-card-rating');
//       if (ratingElem) {
//         // Typical ratingElem text: "4.2 (56 ratings)" or "4.2"
//         const match = ratingElem.innerText.match(/([0-9.]+)(?:\s*\((\d+)\s*ratings?\))?/i);
//         if (match) {
//           rating = match[1];
//           ratingCount = match[2] || "";
//         }
//       }
//       // Some Jiomart cards have separate count as: <span class="plp-card-review-count">56 ratings</span>
//       const countElem = card.querySelector('.plp-card-review-count');
//       if (!ratingCount && countElem) {
//         const match2 = countElem.innerText.match(/(\d+)\s*ratings?/i);
//         ratingCount = match2 ? match2[1] : "";
//       }

//       return { name, price, image, weight, rating, ratingCount };
//     });
//   });

//   await browser.close();
//   return products;
// }

// // ---- API and Server ----
// app.post("/search-all", async (req, res) => {
//   let { location, product } = req.body;
//   if (!product) {
//     return res.status(400).json({ error: "Product is required" });
//   }
//   try {
//     const [bigBasketResults, jiomartResults] = await Promise.all([
//       scrapeBigBasket(location, product),
//       scrapeJioMart(location, product)
//     ]);
//     res.json({ bigbasket: bigBasketResults, jiomart: jiomartResults });
//   } catch (error) {
//     console.error("Error in merged scraping:", error);
//     res.status(500).json({ error: "Failed to scrape data", details: error.toString() });
//   }
// });

// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`);
// });





// const express = require("express");
// const puppeteerExtra = require("puppeteer-extra");
// const StealthPlugin = require("puppeteer-extra-plugin-stealth");
// const bodyParser = require("body-parser");
// const cors = require("cors");

// puppeteerExtra.use(StealthPlugin());

// const app = express();
// const port = process.env.PORT || 3000;

// app.use(cors());
// app.use(bodyParser.json());
// app.use(express.static("public"));

// const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// // ----------- BigBasket SCRAPER -----------
// async function scrapeBigBasket(location, product) {
//   const browser = await puppeteerExtra.launch({
//     headless: false,
//     args: ["--no-sandbox", "--disable-setuid-sandbox"]
//   });
//   const page = await browser.newPage();
//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36");

//   await page.goto("https://www.bigbasket.com/", { waitUntil: "networkidle2" });
//   await sleep(1800);

//   // Handle location popup/modal
//   try {
//     // 1. Click "Select Location"
//     const [locationBtn] = await page.$x("//span[contains(., 'Select Location')]");
//     if (locationBtn) {
//       await locationBtn.click();
//       await sleep(700);

//       // 2. Type location/city/pincode
//       await page.waitForSelector('input[placeholder*="Search"]', { timeout: 6000 });
//       await page.type('input[placeholder*="Search"]', location, { delay: 50 });
//       await sleep(1000);

//       // 3. Wait and select first suggestion
//       await page.waitForSelector('div[role="option"], li[role="option"], div[tabindex="0"]', { timeout: 5000 });
//       const firstSuggestion = await page.$('div[role="option"], li[role="option"], div[tabindex="0"]');
//       if (firstSuggestion) {
//         await firstSuggestion.click();
//         await sleep(1200);
//       }
//     }
//   } catch (err) {
//     // Continue if already set
//   }

//   // Product search as usual
//   const searchInputSelector = 'input[placeholder="Search for Products..."]';
//   await page.waitForSelector(searchInputSelector, { timeout: 15000 });
//   await page.click(searchInputSelector);
//   await page.type(searchInputSelector, product, { delay: 50 });
//   await page.keyboard.press("Enter");
//   await sleep(3500);

//   await page.waitForSelector("ul.grid-cols-9 li", { timeout: 20000 });

//   const products = await page.evaluate(() => {
//     const items = Array.from(document.querySelectorAll("ul.grid-cols-9 > li"));
//     return items.slice(0, 10).map(item => {
//       const name = item.querySelector("h3")?.innerText || "No name";
//       const image = item.querySelector("img")?.src || "";
//       const price = item.innerText.match(/₹\s?\d+(\.\d+)?/)?.[0] || "No price";
//       const weight = item.innerText.match(/\d+\s*[gkmlGML]/i)?.[0] || "";
//       let rating = "";
//       let ratingCount = "";
//       const reviewsContainer = item.querySelector('div[class*="ReviewsAndRatings"]');
//       if (reviewsContainer) {
//         const spans = reviewsContainer.querySelectorAll('span');
//         if (spans.length >= 2) {
//           rating = spans[0].innerText.trim();
//           const match = spans[1].innerText.match(/(\d+)\s*Ratings?/i);
//           ratingCount = match ? match[1] : "";
//         }
//       }
//       return { name, weight, price, image, rating, ratingCount };
//     });
//   });

//   await browser.close();
//   return products;
// }

// // ----------- Jiomart SCRAPER -----------
// async function scrapeJioMart(location, product) {
//   const browser = await puppeteerExtra.launch({ headless: false });
//   const page = await browser.newPage();

//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');

//   // Set geolocation permissions (optional)
//   const context = browser.defaultBrowserContext();
//   await context.overridePermissions('https://www.jiomart.com', ['geolocation']);
//   await page.setGeolocation({ latitude: 13.0827, longitude: 80.2707 }); // Chennai coords by default

//   await page.goto('https://www.jiomart.com/', { waitUntil: 'networkidle2' });
//   await sleep(1500);

//   // Handle location via header "Deliver to" button and enter location
//   try {
//     // Click header location button (id is #btn_pin_code_delivery)
//     await page.waitForSelector('#btn_pin_code_delivery', { timeout: 6000 });
//     await page.click('#btn_pin_code_delivery');
//     await sleep(800);

//     // Type location, wait for suggestion, click first suggestion
//     const pinInputSelector = 'input[data-testid="location-search-input"]';
//     await page.waitForSelector(pinInputSelector, { timeout: 7000 });
//     await page.type(pinInputSelector, location, { delay: 50 });
//     await sleep(1200);

//     // Select the first suggestion (update selector if needed)
//     const firstSuggestion = 'div[data-testid="location-search-results"] div, li[data-testid*="suggestion"]';
//     await page.waitForSelector(firstSuggestion, { timeout: 7000 });
//     await page.click(firstSuggestion);
//     await sleep(1000);

//     // Click the "Apply" button if present to confirm
//     const confirmBtn = await page.$('button[data-testid="apply-btn"], button:contains("Apply")');
//     if (confirmBtn) {
//       await confirmBtn.click();
//       await sleep(900);
//     }
//   } catch (err) {
//     // Continue if location already set
//   }

//   // Search product as usual
//   const searchInputSelector = 'input[name="search"]';
//   await page.waitForSelector(searchInputSelector, { timeout: 12000 });
//   await page.click(searchInputSelector);
//   await page.type(searchInputSelector, product, { delay: 50 });
//   await page.keyboard.press('Enter');
//   await sleep(2500);

//   const cardSelector = 'div.plp-card-container';
//   await page.waitForSelector(cardSelector, { timeout: 10000 });

//   const products = await page.evaluate(() => {
//     const cards = Array.from(document.querySelectorAll('div.plp-card-container'));
//     return cards.slice(0, 10).map(card => {
//       const image = card.querySelector('.plp-card-image-wrapper img')?.src || '';
//       const name = card.querySelector('.plp-card-details-wrapper .plp-card-title')?.innerText || 'No name';
//       const price = card.querySelector('.plp-card-details-wrapper .plp-card-price')?.innerText || 'No price';
//       const weight = card.querySelector('.plp-card-details-wrapper .plp-card-variant')?.innerText || '';
//       let rating = '', ratingCount = '';
//       const ratingElem = card.querySelector('.plp-card-rating');
//       if (ratingElem) {
//         const match = ratingElem.innerText.match(/([0-9.]+)(?:\s*\((\d+)\s*ratings?\))?/i);
//         if (match) {
//           rating = match[1];
//           ratingCount = match[2] || '';
//         }
//       }
//       const countElem = card.querySelector('.plp-card-review-count');
//       if (!ratingCount && countElem) {
//         const match2 = countElem.innerText.match(/(\d+)\s*ratings?/i);
//         ratingCount = match2 ? match2[1] : '';
//       }
//       return { name, price, image, weight, rating, ratingCount };
//     });
//   });

//   await browser.close();
//   return products;
// }

// // ------- API endpoint -------
// app.post('/search-all', async (req, res) => {
//   let { location, product } = req.body;
//   if (!product) {
//     return res.status(400).json({ error: 'Product is required' });
//   }
//   try {
//     const [bigBasketResults, jiomartResults] = await Promise.all([
//       scrapeBigBasket(location, product),
//       scrapeJioMart(location, product)
//     ]);
//     res.json({ bigbasket: bigBasketResults, jiomart: jiomartResults });
//   } catch (error) {
//     console.error('Error in merged scraping:', error);
//     res.status(500).json({ error: 'Failed to scrape data', details: error.toString() });
//   }
// });

// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`);
// });















// const express = require("express");
// const puppeteer = require("puppeteer");
// const bodyParser = require("body-parser");

// const app = express();
// const port = process.env.PORT || 3000; // Use Render's provided port

// const cors = require("cors");
// app.use(cors()); // Allow all origins
// app.use(bodyParser.json());
// app.use(express.static("public"));

// // Global sleep function
// const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));



// async function scrapeBigBasket(location, product) {
//   const browser = await puppeteer.launch({
//     headless: false,
//     args: ['--no-sandbox', '--disable-setuid-sandbox']
//   });
//   const page = await browser.newPage();
//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.131 Safari/537.36");

//   // 1. Navigate to BigBasket homepage.
//   await page.goto("https://www.bigbasket.com/", { waitUntil: "networkidle2" });
//   await sleep(1500);

//   // 2. Close location or popup modal if any (adjust selector as needed)
//   try {
//     const closeModalSelector = 'button.close';
//     await page.waitForSelector(closeModalSelector, { timeout: 5000 });
//     await page.click(closeModalSelector);
//     await sleep(1500);
//   } catch (err) {
//     console.log("Popup not present, continuing...");
//   }

//   // 3. Set location if needed (BigBasket location entry varies by region)
//   // Optional: You could add the logic to set location similarly to Blinkit if required

//   // 4. Type product in search box
//   const searchInputSelector = 'input#input'; // BigBasket uses id=input for search bar
//   await page.waitForSelector(searchInputSelector, { timeout: 10000 });
//   await page.click(searchInputSelector);
//   await page.type(searchInputSelector, product, { delay: 50 });
//   await page.keyboard.press("Enter");
//   await sleep(3000); // wait for products to load

//   // 5. Wait for products grid to appear
//   const gridSelector = 'div#card_desktop div.col-md-3'; // Grid item container in BigBasket product page
//   await page.waitForSelector(gridSelector, { timeout: 30000 });
//   await sleep(1500);

//   // 6. Extract product details from grid
//   const bigBasketProducts = await page.evaluate(() => {
//     const cards = Array.from(document.querySelectorAll('div#card_desktop div.col-md-3'));
//     return cards.slice(0, 10).map(card => {
//       const imageElem = card.querySelector('img.prod_img');
//       const nameElem = card.querySelector('a.qa-product-name');
//       const weightElem = card.querySelector('span.wgt');
//       let price = "No price";
//       const priceElem = card.querySelector('span.discnt-price');
//       if (priceElem) {
//         price = priceElem.innerText.trim();
//       } else {
//         const mrpElem = card.querySelector('span.mrp');
//         price = mrpElem ? mrpElem.innerText.trim() : price;
//       }
//       return {
//         name: nameElem ? nameElem.innerText.trim() : "No name",
//         weight: weightElem ? weightElem.innerText.trim() : "No weight",
//         price,
//         image: imageElem ? imageElem.src : ""
//       };
//     });
//   });

//   await browser.close();
//   return bigBasketProducts;
// }






// // ----------------------
// // Zepto scraper function
// // async function scrapeZepto(product) {
// //   const browser = await puppeteer.launch({
// //     headless: false,
// //     args: ['--no-sandbox', '--disable-setuid-sandbox']
// //   });
// //   const page = await browser.newPage();
// //   await page.setViewport({ width: 850, height: 650 });
// //   await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.131 Safari/537.36");

// //   await page.goto("https://www.zeptonow.com/", { waitUntil: "networkidle2" });
// //   const searchAnchorSelector = 'a[aria-label="Search for products"]';
// //   await page.waitForSelector(searchAnchorSelector, { timeout: 10000 });
// //   await page.click(searchAnchorSelector);
// //   await page.waitForNavigation({ waitUntil: "networkidle2" });

// //   const searchInputSelector = 'input[placeholder*="Search for over"]';
// //   await page.waitForSelector(searchInputSelector, { timeout: 10000 });
// //   await page.type(searchInputSelector, product, { delay: 50 });
// //   await page.keyboard.press("Enter");
// //   await sleep(2000);

// //   // Scroll down to trigger lazy loaded products
// //   for (let i = 0; i < 4; i++) {
// //     await page.keyboard.press("End");
// //     await sleep(2000);
// //   }

// //   // Select product cards by checking anchors that have "ADD" within them
// // const zeptoProducts = await page.evaluate(() => {
// //     // Select all product card anchor links (modify if needed by inspecting the grid parent in Zepto for higher precision)
// //     const productLinks = Array.from(document.querySelectorAll('a[href*="/p/"]'));
// //     return productLinks.slice(0, 10).map(card => {
// //         // Extract image
// //         const imgElem = card.querySelector('img');
// //         const image = imgElem ? imgElem.src : '';
// //         // Extract price
// //         const priceMatch = card.innerText.match(/₹\s?\d+/);
// //         const price = priceMatch ? priceMatch[0] : "No price";
// //         // Extract name: fallback to the text before first line-break or heading
// //         const nameElem = card.querySelector('div[class*="ProductName"], div[class*="c0whg"]');
// //         const name = nameElem ? nameElem.innerText.trim() : card.innerText.split('\n')[0] || "No name";
// //         // Extract weight/quantity if present (regex fallback)
// //         const weightMatch = card.innerText.match(/\d+\s*[gkmlGML]/i);
// //         const weight = weightMatch ? weightMatch[0] : "";

// //         return { name, price, image, weight };
// //     });
// // });

// //   await browser.close();
// //   return zeptoProducts;
// // }

// // ----------------------
// // Blinkit scraper function
// async function scrapeBlinkit(location, product) {
//   const browser = await puppeteer.launch({
//     headless: false,
//     args: ['--no-sandbox', '--disable-setuid-sandbox']
//   });
//   const page = await browser.newPage();
//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.131 Safari/537.36");

//   // 1. Navigate to Blinkit homepage.
//   await page.goto("https://blinkit.com/", { waitUntil: "networkidle2" });
//   await sleep(1500);

//   // 2. Close the initial slider if present.
//   const closeSliderSelector = 'div.DownloadAppModal__BackButtonIcon-sc-1wef47t-14';
//   try {
//     await page.waitForSelector(closeSliderSelector, { timeout: 5000 });
//     await page.click(closeSliderSelector);
//     await sleep(1500);
//   } catch (err) {
//     console.log("Slider not present, continuing...");
//   }

//   // 3. Click "Select manually" in the location modal.
//   const selectManuallySelector = 'div.GetLocationModal__SelectManually-sc-jc7b49-7';
//   await page.waitForSelector(selectManuallySelector, { timeout: 10000 });
//   await page.click(selectManuallySelector);
//   await sleep(1500);

//   // 4. Type the saved location into the location input.
//   const locationInputSelector = 'input[name="select-locality"][placeholder="search delivery location"]';
//   await page.waitForSelector(locationInputSelector, { timeout: 10000 });
//   await page.click(locationInputSelector);
//   await page.type(locationInputSelector, location, { delay: 50 });
//   // Remove last two characters to trigger suggestions.
//   await sleep(1000);
//   await page.keyboard.press("Backspace");
//   await page.keyboard.press("Backspace");
//   await sleep(1500);

//   // 5. Click the first address result.
//   const addressResultSelector = 'div.LocationSearchList__LocationListContainer-sc-93rfr7-0.lcVvPT';
//   await page.waitForSelector(addressResultSelector, { timeout: 10000 });
//   await page.click(`${addressResultSelector} > div`);
//   await sleep(1500);

//   // (Skipping the confirm button step as per your updated request)

//   // 6. Click the search bar's animation wrapper to open the modal search.
//   await page.goto("https://blinkit.com/s/", { waitUntil: "networkidle2" });
//   await sleep(1500);

//   // 7. Wait for the modal search input to appear, then type the product query.
//   const searchInputSelector = 'input[placeholder*="Search"]';
//   await page.waitForSelector(searchInputSelector, { timeout: 10000 });
//   await page.type(searchInputSelector, product, { delay: 50 });
//   await page.keyboard.press("Enter");
//   await sleep(2000);

//   // 8. Wait for the product grid to load.
//   const gridSelector = 'div[data-pf="reset"][style*="grid-column: span 6"]';
//   await page.waitForSelector(gridSelector, { timeout: 30000 });
//   await sleep(1500);

//   // 9. Extract details from the first 10 product cards.
//   const blinkitProducts = await page.evaluate(() => {
//     const cards = Array.from(document.querySelectorAll('div[data-pf="reset"][style*="grid-column: span 6"]'));
//     return cards.slice(0, 10).map(card => {
//       const imageElem = card.querySelector('div.tw-overflow-hidden img');
//       const nameElem = card.querySelector('div.tw-text-300.tw-font-semibold.tw-line-clamp-2') ||
//                        card.querySelector('div.Product__UpdatedTitle-sc-11dk8zk-9');
//       const weightElem = card.querySelector('div.tw-text-200.tw-font-medium.tw-line-clamp-1');
//       let price = "No price";
//       const priceDivs = Array.from(card.querySelectorAll('div.tw-text-200.tw-font-semibold'));
//       for (let div of priceDivs) {
//         const text = div.innerText.trim();
//         if (text.startsWith("₹")) {
//           price = text;
//           break;
//         }
//       }
//       return {
//         name: nameElem ? nameElem.innerText.trim() : "No name",
//         weight: weightElem ? weightElem.innerText.trim() : "No weight",
//         price,
//         image: imageElem ? imageElem.src : ""
//       };
//     });
//   });

//   await browser.close();
//   return blinkitProducts;
// }

// // ----------------------
// // Merged endpoint: /search-all
// // app.post("/search-all", async (req, res) => {
// //   let { location, product } = req.body;
// //   if (!product) {
// //     return res.status(400).json({ error: "Product is required" });
// //   }
// //   try {
// //     const [zeptoResults, blinkitResults] = await Promise.all([
// //       scrapeZepto(product),
// //       scrapeBlinkit(location, product)
// //     ]);
// //     res.json({ zepto: zeptoResults, blinkit: blinkitResults });
// //   } catch (error) {
// //     console.error("Error in merged scraping:", error);
// //     res.status(500).json({ error: "Failed to scrape data", details: error.toString() });
// //   }
// // });

// // app.listen(port, () => {
// //   console.log(`Server running at http://localhost:${port}`);
// // });


// app.post("/search-all", async (req, res) => {
//   let { location, product } = req.body;
//   if (!product) {
//     return res.status(400).json({ error: "Product is required" });
//   }
//   try {
//     const [bigBasketResults, blinkitResults] = await Promise.all([
//       scrapeBigBasket(location, product),
//       scrapeBlinkit(location, product)
//     ]);
//     res.json({ bigbasket: bigBasketResults, blinkit: blinkitResults });
//   } catch (error) {
//     console.error("Error in merged scraping:", error);
//     res.status(500).json({ error: "Failed to scrape data", details: error.toString() });
//   }
// });
// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`);
//  });





























































// const express = require("express");
// const puppeteerExtra = require('puppeteer-extra');
// const StealthPlugin = require('puppeteer-extra-plugin-stealth');
// const bodyParser = require("body-parser");
// const cors = require("cors");

// puppeteerExtra.use(StealthPlugin());

// const app = express();
// const port = process.env.PORT || 3000;

// app.use(cors());
// app.use(bodyParser.json());
// app.use(express.static("public"));

// const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

// async function scrapeBlinkit(location, product) {
//   const browser = await puppeteerExtra.launch({
//     headless: false,
//     args: ['--no-sandbox', '--disable-setuid-sandbox'],
//   });
//   const page = await browser.newPage();
//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.131 Safari/537.36");

//   // Blinkit scraping logic similar to your code
//   // 1. Navigate to Blinkit homepage.
//   await page.goto("https://blinkit.com/", { waitUntil: "networkidle2" });
//   await sleep(1500);

//   // 2. Close initial slider if present
//   try {
//     const closeSliderSelector = 'div.DownloadAppModal__BackButtonIcon-sc-1wef47t-14';
//     await page.waitForSelector(closeSliderSelector, { timeout: 5000 });
//     await page.click(closeSliderSelector);
//     await sleep(1500);
//   } catch {
//     console.log("Slider not present, continuing...");
//   }

//   // 3. Select manually location modal
//   const selectManuallySelector = 'div.GetLocationModal__SelectManually-sc-jc7b49-7';
//   await page.waitForSelector(selectManuallySelector, { timeout: 10000 });
//   await page.click(selectManuallySelector);
//   await sleep(1500);

//   // 4. Enter location and select address
//   const locationInputSelector = 'input[name="select-locality"][placeholder="search delivery location"]';
//   await page.waitForSelector(locationInputSelector, { timeout: 10000 });
//   await page.click(locationInputSelector);
//   await page.type(locationInputSelector, location, { delay: 50 });
//   await sleep(1000);
//   await page.keyboard.press("Backspace");
//   await page.keyboard.press("Backspace");
//   await sleep(1500);

//   const addressResultSelector = 'div.LocationSearchList__LocationListContainer-sc-93rfr7-0.lcVvPT';
//   await page.waitForSelector(addressResultSelector, { timeout: 10000 });
//   await page.click(`${addressResultSelector} > div`);
//   await sleep(1500);

//   // 5. Navigate to search page and do search
//   await page.goto("https://blinkit.com/s/", { waitUntil: "networkidle2" });
//   await sleep(1500);

//   const searchInputSelector = 'input[placeholder*="Search"]';
//   await page.waitForSelector(searchInputSelector, {timeout:10000});
//   await page.type(searchInputSelector, product, { delay: 50 });
//   await page.keyboard.press("Enter");
//   await sleep(2000);

//   // 6. Wait for product grid and extract products details
//   const gridSelector = 'div[data-pf="reset"][style*="grid-column: span 6"]';
//   await page.waitForSelector(gridSelector, { timeout: 30000 });
//   await sleep(1500);

//   const blinkitProducts = await page.evaluate(() => {
//     const cards = Array.from(document.querySelectorAll('div[data-pf="reset"][style*="grid-column: span 6"]'));
//     return cards.slice(0, 10).map(card => {
//       const imageElem = card.querySelector('div.tw-overflow-hidden img');
//       const nameElem = card.querySelector('div.tw-text-300.tw-font-semibold.tw-line-clamp-2') || card.querySelector('div.Product__UpdatedTitle-sc-11dk8zk-9');
//       const weightElem = card.querySelector('div.tw-text-200.tw-font-medium.tw-line-clamp-1');
//       let price = "No price";
//       const priceDivs = Array.from(card.querySelectorAll('div.tw-text-200.tw-font-semibold'));
//       for (let div of priceDivs) {
//         const text = div.innerText.trim();
//         if (text.startsWith("₹")) {
//           price = text;
//           break;
//         }
//       }
//       return {
//         name: nameElem ? nameElem.innerText.trim() : "No name",
//         weight: weightElem ? weightElem.innerText.trim() : "No weight",
//         price,
//         image: imageElem ? imageElem.src : ""
//       };
//     });
//   });

//   await browser.close();
//   return blinkitProducts;
// }




// async function scrapeBigBasket(location, product) {
//   const browser = await puppeteerExtra.launch({
//     headless: false,
//     args: ['--no-sandbox', '--disable-setuid-sandbox']
//   });
//   const page = await browser.newPage();

//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');

//   await page.goto('https://www.bigbasket.com/', { waitUntil: 'networkidle2' });
//   await sleep(1500);

//   try {
//     await page.waitForSelector('button.close', { timeout: 5000 });
//     await page.click('button.close');
//     await sleep(500);
//   } catch (e) {}

//   // Search box (use placeholder selector as previously discussed)
//   const searchInputSelector = 'input[placeholder="Search for Products..."]';
//   await page.waitForSelector(searchInputSelector, { timeout: 15000 });
//   await page.click(searchInputSelector);
//   await page.type(searchInputSelector, product, { delay: 50 });
//   await page.keyboard.press('Enter');
//   await sleep(3000);

//   // Wait for new products grid after search
//   await page.waitForSelector('ul.grid-cols-9 li', { timeout: 20000 });

//   const products = await page.evaluate(() => {
//     const items = Array.from(document.querySelectorAll('ul.grid-cols-9 > li'));
//     return items.slice(0, 10).map(item => {
//       const name = item.querySelector('h3')?.innerText || 'No name';
//       const image = item.querySelector('img')?.src || '';
//       const price = item.innerText.match(/₹\s?\d+(\.\d+)?/)?.[0] || 'No price';
//       const weight = item.innerText.match(/\d+\s*[gkmlGML]/i)?.[0] || '';
//       return { name, weight, price, image };
//     });
//   });

//   await browser.close();
//   return products;
// }








// app.post("/search-all", async (req, res) => {
//   let { location, product } = req.body;
//   if (!product) {
//     return res.status(400).json({ error: "Product is required" });
//   }
//   try {
//     const [bigBasketResults, blinkitResults] = await Promise.all([
//       scrapeBigBasket(location, product),
//       scrapeBlinkit(location, product)
//     ]);
//     res.json({ bigbasket: bigBasketResults, blinkit: blinkitResults });
//   } catch (error) {
//     console.error("Error in merged scraping:", error);
//     res.status(500).json({ error: "Failed to scrape data", details: error.toString() });
//   }
// });

// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`);
// });









































const express = require("express");
const puppeteerExtra = require('puppeteer-extra');
const StealthPlugin = require('puppeteer-extra-plugin-stealth');
const bodyParser = require("body-parser");
const cors = require("cors");

puppeteerExtra.use(StealthPlugin());

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function scrapeBlinkit(location, product) {
  const browser = await puppeteerExtra.launch({
    headless: false,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 850, height: 650 });
  await page.setUserAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.131 Safari/537.36");

  // Blinkit scraping logic similar to your code
  // 1. Navigate to Blinkit homepage.
  await page.goto("https://blinkit.com/", { waitUntil: "networkidle2" });
  await sleep(1500);

  // 2. Close initial slider if present
  try {
    const closeSliderSelector = 'div.DownloadAppModal__BackButtonIcon-sc-1wef47t-14';
    await page.waitForSelector(closeSliderSelector, { timeout: 5000 });
    await page.click(closeSliderSelector);
    await sleep(1500);
  } catch {
    console.log("Slider not present, continuing...");
  }

  // 3. Select manually location modal
  const selectManuallySelector = 'div.GetLocationModal__SelectManually-sc-jc7b49-7';
  await page.waitForSelector(selectManuallySelector, { timeout: 10000 });
  await page.click(selectManuallySelector);
  await sleep(1500);

  // 4. Enter location and select address
  const locationInputSelector = 'input[name="select-locality"][placeholder="search delivery location"]';
  await page.waitForSelector(locationInputSelector, { timeout: 10000 });
  await page.click(locationInputSelector);
  await page.type(locationInputSelector, location, { delay: 50 });
  await sleep(1000);
  await page.keyboard.press("Backspace");
  await page.keyboard.press("Backspace");
  await sleep(1500);

  const addressResultSelector = 'div.LocationSearchList__LocationListContainer-sc-93rfr7-0.lcVvPT';
  await page.waitForSelector(addressResultSelector, { timeout: 10000 });
  await page.click(`${addressResultSelector} > div`);
  await sleep(1500);

  // 5. Navigate to search page and do search
  await page.goto("https://blinkit.com/s/", { waitUntil: "networkidle2" });
  await sleep(1500);

  const searchInputSelector = 'input[placeholder*="Search"]';
  await page.waitForSelector(searchInputSelector, {timeout:10000});
  await page.type(searchInputSelector, product, { delay: 50 });
  await page.keyboard.press("Enter");
  await sleep(2000);

  // 6. Wait for product grid and extract products details
  const gridSelector = 'div[data-pf="reset"][style*="grid-column: span 6"]';
  await page.waitForSelector(gridSelector, { timeout: 30000 });
  await sleep(1500);

  const blinkitProducts = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('div[data-pf="reset"][style*="grid-column: span 6"]'));
    return cards.slice(0, 10).map(card => {
      const imageElem = card.querySelector('div.tw-overflow-hidden img');
      const nameElem = card.querySelector('div.tw-text-300.tw-font-semibold.tw-line-clamp-2') || card.querySelector('div.Product__UpdatedTitle-sc-11dk8zk-9');
      const weightElem = card.querySelector('div.tw-text-200.tw-font-medium.tw-line-clamp-1');
      let price = "No price";
      const priceDivs = Array.from(card.querySelectorAll('div.tw-text-200.tw-font-semibold'));
      for (let div of priceDivs) {
        const text = div.innerText.trim();
        if (text.startsWith("₹")) {
          price = text;
          break;
        }
      }
      return {
        name: nameElem ? nameElem.innerText.trim() : "No name",
        weight: weightElem ? weightElem.innerText.trim() : "No weight",
        price,
        image: imageElem ? imageElem.src : ""
      };
    });
  });

  await browser.close();
  return blinkitProducts;
}

// async function scrapeBigBasket(location, product) {
//   const browser = await puppeteerExtra.launch({
//     headless: false,
//     args: ['--no-sandbox', '--disable-setuid-sandbox']
//   });
//   const page = await browser.newPage();

//   await page.setViewport({ width: 850, height: 650 });
//   await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');

//   await page.goto('https://www.bigbasket.com/', { waitUntil: 'networkidle2' });
//   await sleep(1500);

//   // Close modal if appears
//   try {
//     const closeModalBtn = 'button.close';
//     await page.waitForSelector(closeModalBtn, { timeout: 5000 });
//     await page.click(closeModalBtn);
//     await sleep(1500);
//   } catch (e) {
//     console.log('No modal to close');
//   }

//   // Use placeholder-based selector for the search input
//   const searchBoxSelector = 'input[placeholder="Search for Products..."]';
//   await page.waitForSelector(searchBoxSelector, { timeout: 15000 });
//   await page.click(searchBoxSelector);
//   await page.type(searchBoxSelector, product, { delay: 50 });
//   await page.keyboard.press('Enter');
//   await sleep(3000);

//   // Wait for product cards, you may need to update this selector as well
//   const productGridSelector = 'div#card_desktop div.col-md-3';
//   await page.waitForSelector(productGridSelector, { timeout: 30000 });
//   await sleep(1500);

//   const products = await page.evaluate(() => {
//     const items = Array.from(document.querySelectorAll('div#card_desktop div.col-md-3'));
//     return items.slice(0, 10).map(item => {
//       const image = item.querySelector('img')?.src || '';
//       const name = item.querySelector('a')?.innerText.trim() || 'No name';
//       const weight = item.querySelector('span.wgt')?.innerText.trim() || 'No weight';
//       let price = 'No price';
//       const priceElem = item.querySelector('span.discnt-price');
//       if (priceElem) price = priceElem.innerText.trim();
//       else {
//         const mrpElem = item.querySelector('span.mrp');
//         if (mrpElem) price = mrpElem.innerText.trim();
//       }
//       return { name, weight, price, image };
//     });
//   });

//   await browser.close();
//   return products;
// }




async function scrapeBigBasket(location, product) {
  const browser = await puppeteerExtra.launch({
    headless: false,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();

  await page.setViewport({ width: 850, height: 650 });
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36');

  await page.goto('https://www.bigbasket.com/', { waitUntil: 'networkidle2' });
  await sleep(1500);

  try {
    await page.waitForSelector('button.close', { timeout: 5000 });
    await page.click('button.close');
    await sleep(500);
  } catch (e) {}

  // Search box (use placeholder selector as previously discussed)
  const searchInputSelector = 'input[placeholder="Search for Products..."]';
  await page.waitForSelector(searchInputSelector, { timeout: 15000 });
  await page.click(searchInputSelector);
  await page.type(searchInputSelector, product, { delay: 50 });
  await page.keyboard.press('Enter');
  await sleep(3000);

  // Wait for new products grid after search
  await page.waitForSelector('ul.grid-cols-9 li', { timeout: 20000 });

  const products = await page.evaluate(() => {
    const items = Array.from(document.querySelectorAll('ul.grid-cols-9 > li'));
    return items.slice(0, 10).map(item => {
      const name = item.querySelector('h3')?.innerText || 'No name';
      const image = item.querySelector('img')?.src || '';
      const price = item.innerText.match(/₹\s?\d+(\.\d+)?/)?.[0] || 'No price';
      const weight = item.innerText.match(/\d+\s*[gkmlGML]/i)?.[0] || '';
      return { name, weight, price, image };
    });
  });

  await browser.close();
  return products;
}








app.post("/search-all", async (req, res) => {
  let { location, product } = req.body;
  if (!product) {
    return res.status(400).json({ error: "Product is required" });
  }
  try {
    const [bigBasketResults, blinkitResults] = await Promise.all([
      scrapeBigBasket(location, product),
      scrapeBlinkit(location, product)
    ]);
    res.json({ bigbasket: bigBasketResults, blinkit: blinkitResults });
  } catch (error) {
    console.error("Error in merged scraping:", error);
    res.status(500).json({ error: "Failed to scrape data", details: error.toString() });
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

