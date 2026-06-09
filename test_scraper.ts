import axios from 'axios';
import * as cheerio from 'cheerio';

async function testScraper(url: string) {
    try {
        const response = await axios.get(url, {
          headers: {
            'User-Agent':
              'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Accept-Language': 'en-US,en;q=0.9',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
            'Upgrade-Insecure-Requests': '1',
            'Sec-Fetch-Dest': 'document',
            'Sec-Fetch-Mode': 'navigate',
            'Sec-Fetch-Site': 'none',
            'Sec-Fetch-User': '?1',
            'Cache-Control': 'max-age=0'
          },
          timeout: 10000,
        });
        const html = response.data;
        const $ = cheerio.load(html);
        
        let title, price, currency, availability, rating, review_count, seller, image_url;

        let jsonLdData: any = null;
        $('script[type="application/ld+json"]').each((_, el) => {
            try {
              const data = JSON.parse($(el).html() || '{}');
              if (Array.isArray(data)) {
                const prod = data.find((d) => d['@type'] === 'Product');
                if (prod) jsonLdData = prod;
              } else if (data['@type'] === 'Product') {
                jsonLdData = data;
              } else if (data['@graph']) {
                const prod = data['@graph'].find((d: any) => d['@type'] === 'Product');
                if (prod) jsonLdData = prod;
              }
            } catch (e) {}
        });

        if (jsonLdData) {
            title = jsonLdData.name;
            const img = jsonLdData.image;
            if (Array.isArray(img) && img.length > 0) image_url = img[0];
            else if (typeof img === 'string') image_url = img;
    
            const offers = jsonLdData.offers;
            if (offers) {
              price = offers.price;
              currency = offers.priceCurrency;
              availability = offers.availability ? offers.availability.split('/').pop() : null;
              seller = offers.seller ? offers.seller.name : null;
            }
    
            const aggRating = jsonLdData.aggregateRating;
            if (aggRating) {
              rating = aggRating.ratingValue;
              review_count = aggRating.reviewCount;
            }
        }

        if (!title) {
            title = $('#productTitle').text() || $('.product-title').text() || $('h1').first().text() || $('meta[property="og:title"]').attr('content') || $('title').text() || null;
        }
        
        if (!price) {
            price = $('.a-price .a-offscreen').first().text() || $('#priceblock_ourprice').text() || $('#priceblock_dealprice').text() || $('.price').first().text() || $('[itemprop="price"]').text() || $('meta[property="product:price:amount"]').attr('content') || null;
            if (price) {
               price = String(price).replace(/[^\d.,₹$€£]/g, '').trim();
               if (!currency) {
                 if (price.includes('$')) currency = 'USD';
                 else if (price.includes('₹')) currency = 'INR';
                 else if (price.includes('€')) currency = 'EUR';
                 else if (price.includes('£')) currency = 'GBP';
                 else currency = $('meta[property="product:price:currency"]').attr('content') || null;
               }
            }
        }
          
        if (!availability) {
            availability = $('#availability').text() || $('[itemprop="availability"]').text() || null;
            if (availability) {
                availability = String(availability).replace(/\s+/g, ' ').trim();
            }
        }
          
        if (!rating) {
            rating = $('[data-hook="rating-out-of-text"]').first().text() || $('.a-icon-alt').first().text() || $('[itemprop="ratingValue"]').text() || null;
            if (rating) {
                rating = String(rating).replace(/out of.*/i, '').trim();
            }
        }
          
        if (!review_count) {
            review_count = $('#acrCustomerReviewText').first().text() || $('[data-hook="total-review-count"]').first().text() || $('[itemprop="reviewCount"]').text() || null;
            if (review_count) {
                review_count = String(review_count).replace(/[^\d]/g, '').trim();
            }
        }
    
        if (!seller) {
            seller = $('#sellerProfileTriggerId').text() || $('.merchant-info').first().text() || null;
        }

        const product = {
            title: title ? String(title).replace(/\s+/g, ' ').trim() : 'Unavailable',
            price: price ? String(price).replace(/\s+/g, '') : 'Unavailable',
            currency: currency ? String(currency) : 'Unavailable',
            availability: availability ? String(availability).replace(/\s+/g, ' ').trim() : 'Unavailable',
            rating: rating ? String(rating) : 'Unavailable',
            review_count: review_count ? String(review_count) : 'Unavailable',
            seller: seller ? String(seller).replace(/\s+/g, ' ').trim() : 'Unavailable',
            image_url: image_url || null,
        };

        console.log(JSON.stringify(product, null, 2));

    } catch (err: any) {
        console.log("Error:", err.message);
    }
}

testScraper('https://www.amazon.in/dp/B0CHX1W1XY'); // iPhone 15 example
