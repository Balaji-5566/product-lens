import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';

puppeteer.use(StealthPlugin());

async function run() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  try {
    const page = await browser.newPage();
    console.log('Navigating...');
    await page.goto('https://www.flipkart.com/apple-iphone-15-pro-max-black-titanium-256-gb/p/itm6ac6485515ae4', {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });
    console.log('Waiting 5 seconds...');
    await new Promise(r => setTimeout(r, 5000));
    
    const data = await page.evaluate(() => {
      // Find all elements containing ₹
      const rupeeEls = Array.from(document.querySelectorAll('*'))
        .filter(el => el.children.length === 0 && el.textContent.includes('₹'))
        .map(el => {
          let current = el;
          let path = [];
          while (current && current.tagName !== 'BODY') {
            path.push(current.tagName + (current.className ? '.' + current.className.split(' ').join('.') : ''));
            current = current.parentElement;
          }
          return {
            text: el.textContent.trim(),
            path: path.reverse().join(' > ')
          };
        });
        
      return rupeeEls.slice(0, 10);
    });
    
    console.log('Rupee elements with selectors:', data);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await browser.close();
  }
}

run();
