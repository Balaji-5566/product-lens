import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

# Try relative import, fallback to direct import
try:
    from .schemas import ProductRequest, AnalysisResult, ComparisonRequest, ComparisonResult
    from .extractor import fetch_html, extract_product_data
    from .analyzer import analyze_product, analyze_product_by_name, compare_products
    from .utils import is_valid_url
except (ImportError, ValueError):
    from schemas import ProductRequest, AnalysisResult, ComparisonRequest, ComparisonResult
    from extractor import fetch_html, extract_product_data
    from analyzer import analyze_product, analyze_product_by_name, compare_products
    from utils import is_valid_url

# Load environment variables
load_dotenv()

app = FastAPI(title="ProductLens Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/analyze", response_model=AnalysisResult)
async def analyze_endpoint(request: ProductRequest):
    print(f"🔍 Received request: {request.url[:100]}...")
    
    if not is_valid_url(request.url):
        print(f"⌨️ Processing as keyword search: \"{request.url}\"")
        return analyze_product_by_name(request.url)
        
    print(f"🌐 Scraping URL: {request.url}")
    try:
        html_content = await fetch_html(request.url)
    except Exception as e:
        print(f"❌ Failed to fetch product URL: {e}")
        raise HTTPException(status_code=400, detail=f"Failed to fetch product URL. Some websites block automated requests.")
        
    try:
        product_data = extract_product_data(html_content, request.url)
        print(f"✅ Extracted product: {product_data.title[:50]}...")
    except Exception as e:
        print(f"❌ Failed to parse product details: {e}")
        raise HTTPException(status_code=500, detail="Failed to parse product details from page")
        
    print(f"🤖 Analyzing product with AI...")
    analysis_result = analyze_product(product_data)
    print(f"✨ Analysis complete for: {analysis_result.short_title}")
    
    return analysis_result

@app.post("/api/compare", response_model=ComparisonResult)
async def compare_endpoint(request: ComparisonRequest):
    print(f"⚖️ Comparing: {request.p1.short_title or request.p1.product.title} VS {request.p2.short_title or request.p2.product.title}")
    return compare_products(request.p1, request.p2)

@app.get("/health")
def health_check():
    return {"status": "ok"}
