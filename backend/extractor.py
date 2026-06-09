import httpx
from bs4 import BeautifulSoup
import json
# Try relative import, fallback to direct import
try:
    from .schemas import ProductData
    from .utils import clean_text
except (ImportError, ValueError):
    from schemas import ProductData
    from utils import clean_text

async def fetch_html(url: str) -> str:
    user_agents = [
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1",
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/121.0.0.0 Safari/537.36"
    ]
    
    last_error = None
    async with httpx.AsyncClient(follow_redirects=True, timeout=15.0) as client:
        for ua in user_agents:
            try:
                headers = {
                    "User-Agent": ua,
                    "Accept-Language": "en-US,en;q=0.9",
                    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
                    "Cache-Control": "no-cache",
                    "Pragma": "no-cache",
                }
                response = await client.get(url, headers=headers)
                response.raise_for_status()
                
                # Basic CAPTCHA/Bot check
                if "captcha" in response.text.lower() or "bot activity" in response.text.lower():
                    print(f"⚠️ CAPTCHA/Bot detection triggered with UA: {ua[:30]}...")
                    continue
                    
                return response.text
            except Exception as e:
                print(f"⚠️ Scrape attempt failed with UA {ua[:30]}...: {e}")
                last_error = e
                continue
                
    raise Exception(f"All scraping attempts failed. Last error: {last_error}")

def extract_product_data(html: str, url: str) -> ProductData:
    soup = BeautifulSoup(html, 'html.parser')
    
    json_ld_data = None
    structured_data_scripts = soup.find_all('script', type='application/ld+json')
    for script in structured_data_scripts:
        try:
            data = json.loads(script.string)
            if isinstance(data, dict):
                if data.get('@type') == 'Product':
                    json_ld_data = data
                elif '@graph' in data:
                    for item in data['@graph']:
                        if item.get('@type') == 'Product':
                            json_ld_data = item
            elif isinstance(data, list):
                for item in data:
                    if item.get('@type') == 'Product':
                        json_ld_data = item
        except Exception:
            continue

    title, price, currency, availability = None, None, None, None
    rating, review_count, seller, image_url = None, None, None, None

    if json_ld_data:
        title = json_ld_data.get('name')
        image = json_ld_data.get('image')
        if isinstance(image, list) and len(image) > 0:
            image_url = image[0]
        elif isinstance(image, str):
            image_url = image
            
        offers = json_ld_data.get('offers', {})
        if isinstance(offers, dict):
            price = offers.get('price')
            currency = offers.get('priceCurrency')
            availability = offers.get('availability')
            if availability:
                availability = availability.split("/")[-1]
            seller_obj = offers.get('seller', {})
            if isinstance(seller_obj, dict):
                seller = seller_obj.get('name')
        
        agg_rating = json_ld_data.get('aggregateRating', {})
        if isinstance(agg_rating, dict):
            rating = agg_rating.get('ratingValue')
            review_count = agg_rating.get('reviewCount')

    if not title:
        og_title = soup.find('meta', property='og:title')
        title = og_title['content'] if og_title else soup.title.string if soup.title else None
    
    # --- ENHANCED IMAGE EXTRACTION ---
    def is_bad_image(url_str):
        if not url_str: return True
        # Reject common generic images/logos/placeholders
        bad_keywords = [
            "logo", "prime", "amazon-pixel", "g-m-assets", "sprite", 
            "transparent-pixel", "favicon", "placeholder", "default-image",
            "indicator", "loading", "no-image", "ad-system"
        ]
        url_lower = url_str.lower()
        return any(k in url_lower for k in bad_keywords)

    # Scrape with fallbacks
    if is_bad_image(image_url):
        # 1. Try specific high-res attributes
        for img in soup.find_all('img'):
            # Amazon dynamic images
            dyn_img = img.get('data-a-dynamic-image')
            if dyn_img:
                try:
                    imgs = json.loads(dyn_img)
                    if imgs:
                        # Find highest res URL (keys of the dict)
                        candidate = list(imgs.keys())[0]
                        if not is_bad_image(candidate):
                            image_url = candidate
                            break
                except: pass
            
            # High res attributes
            for attr in ['data-old-hires', 'data-zoom-image', 'large-image-url']:
                val = img.get(attr)
                if val and not is_bad_image(val):
                    image_url = val
                    break
            if not is_bad_image(image_url): break

    if is_bad_image(image_url):
        # 2. Try IDs/Classes (Amazon/Flipkart)
        target = soup.find('img', id='landingImage') or \
                 soup.find('img', id='imgBlkFront') or \
                 soup.find('img', id='main-image') or \
                 soup.find('img', id='imgTagWrapperId') or \
                 soup.find('img', class_='_396cs4') or \
                 soup.find('img', class_='_2r_T1_') or \
                 soup.find('img', class_='_3exPp9')
        if target and target.get('src') and not is_bad_image(target.get('src')):
            image_url = target.get('src')

    if is_bad_image(image_url):
        # 3. Try OpenGraph/Twitter Meta
        for tag in [('meta', 'property', 'og:image'), ('meta', 'name', 'twitter:image')]:
            meta = soup.find(tag[0], {tag[1]: tag[2]})
            if meta and meta.get('content') and not is_bad_image(meta.get('content')):
                image_url = meta['content']
                break

    # --- FALLBACKS FOR OTHER FIELDS ---
    if not seller or seller == "Unavailable":
        merchant = soup.find('a', id='sellerProfileTriggerId') or \
                   soup.find('div', id='merchant-info') or \
                   soup.find('span', class_='tabular-buybox-text') or \
                   soup.find('div', id='fresh-merchant-info')
        if merchant:
            seller = merchant.get_text(separator=" ").strip()

    if not price or price == "Unavailable":
        # Amazon price selectors
        p_tag = soup.find('span', class_='a-price-whole') or \
                soup.find('span', id='priceblock_ourprice') or \
                soup.find('span', id='priceblock_dealprice')
        if p_tag:
            price = p_tag.get_text().strip().replace(',', '').replace('₹', '')

    return ProductData(
        url=url,
        title=clean_text(str(title)) if title else "Unavailable",
        price=str(price) if price is not None else "Unavailable",
        currency=str(currency) if currency else "Unavailable",
        availability=clean_text(str(availability)) if availability else "Unavailable",
        rating=str(rating) if rating is not None else "Unavailable",
        review_count=str(review_count) if review_count is not None else "Unavailable",
        seller=clean_text(str(seller)) if seller else "Unavailable",
        image_url=image_url
    )
