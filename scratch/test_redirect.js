import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';

puppeteer.use(StealthPlugin());

async function run() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: false,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  try {
    const page = await browser.newPage();
    console.log('Navigating...');
    await page.goto('https://dl.flipkart.com/s/jpnzUcuuuN', {
      waitUntil: 'networkidle2',
      timeout: 30000
    });
    console.log('Waiting 5 seconds...');
    await new Promise(r => setTimeout(r, 5000));
    
    const data = await page.evaluate(() => {
      // Find element with largest font size containing ₹
      const rupeeElements = Array.from(document.querySelectorAll('*'))
        .filter(el => el.children.length === 0 && el.textContent.includes('₹'));
        
      let maxFontSize = 0;
      let mainPriceText = '';
      
      rupeeElements.forEach(el => {
        const style = window.getComputedStyle(el);
        const fontSize = parseFloat(style.fontSize);
        if (fontSize > maxFontSize) {
          maxFontSize = fontSize;
          mainPriceText = el.textContent.trim();
        }
      });
      
      // Find main product image by size and source
      const images = Array.from(document.querySelectorAll('img'))
        .map(img => ({
          src: img.src,
          width: img.naturalWidth || img.width,
          height: img.naturalHeight || img.height
        }))
        .filter(img => img.src.includes('rukminim2.flixcart.com') && !img.src.includes('batman-returns'));
        
      // Sort images by size descending (largest is main product image)
      images.sort((a, b) => (b.width * b.height) - (a.width * a.height));
      
      return {
        title: document.title,
        price: mainPriceText,
        maxFontSize,
        images: images.slice(0, 3)
      };
    });
    
    console.log('Parsed Results:', data);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    await browser.close();
  }
}

run();
