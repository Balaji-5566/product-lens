import os
import re
import json
import google.generativeai as genai
from dotenv import load_dotenv

# Try relative import, fallback to direct import
try:
    from .schemas import ProductData, AnalysisResult, ComparisonResult
except (ImportError, ValueError):
    from schemas import ProductData, AnalysisResult, ComparisonResult

# Load environment variables from .env file
load_dotenv()

# Configure Gemini API
api_key = os.environ.get("GEMINI_API_KEY")
if api_key:
    genai.configure(api_key=api_key)
else:
    print("WARNING: GEMINI_API_KEY not found in environment variables.")

model = genai.GenerativeModel("gemini-2.0-flash")


def _safe_parse(response) -> dict:
    """Extract and parse JSON from a Gemini response, handling markdown fences and blocked responses."""
    try:
        if not response:
            return {}
            
        # Safely get text, handling cases where the response is blocked
        try:
            raw = response.text
        except (ValueError, AttributeError) as e:
            print(f"Could not retrieve text from AI response (likely blocked): {e}")
            return {}

        if not raw:
            return {}

        # Strip markdown code fences if present
        cleaned = re.sub(r"```json\s*", "", raw, flags=re.IGNORECASE)
        cleaned = re.sub(r"```\s*", "", cleaned).strip()
        
        # Extract first JSON object if there's surrounding text (non-greedy)
        match = re.search(r"\{.*?\}", cleaned, re.DOTALL)
        if match:
            cleaned = match.group(0)
            
        return json.loads(cleaned)
    except Exception as e:
        # Don't try to access response.text here as it might be what failed
        print(f"JSON parse error: {e}")
        return {}


def analyze_product_by_name(product_name: str) -> AnalysisResult:
    prompt = f"""Analyze the product or product category: "{product_name}"

Return ONLY a valid JSON object — no explanation, no markdown:
{{
    "category": "product category",
    "estimated_price": "price range in USD",
    "pros": ["benefit 1", "benefit 2", "benefit 3"],
    "cons": ["concern 1", "concern 2"],
    "offers": ["saving tip 1", "saving tip 2"],
    "verdict": "brief buying recommendation",
    "short_title": "concise 4-6 word name",
    "highlights": ["key spec 1", "key spec 2", "key spec 3"]
}}"""

    try:
        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        parsed = _safe_parse(response)

        product = ProductData(
            url="search",
            title=product_name,
            price=parsed.get("estimated_price") or "N/A",
            currency="USD",
            availability="General Search",
            rating="N/A",
            review_count="N/A",
            seller=parsed.get("category") or "General",
            image_url=None
        )

        pros = parsed.get("pros") or []
        cons = parsed.get("cons") or []

        return AnalysisResult(
            product=product,
            pros=pros if pros else ["General purpose product with broad use cases"],
            cons=cons if cons else ["Limited data available for detailed analysis"],
            offers=parsed.get("offers") or [],
            verdict=parsed.get("verdict") or "Research recommended before buying",
            short_title=parsed.get("short_title") or product_name,
            highlights=parsed.get("highlights") or []
        )

    except Exception as e:
        print(f"Error during AI search analysis: {e}")
        product = ProductData(
            url="search",
            title=product_name,
            price="N/A",
            currency="USD",
            availability="General Search",
            rating="N/A",
            review_count="N/A",
            seller="General",
            image_url=None
        )
        return AnalysisResult(
            product=product,
            pros=["Popular product category with established market presence"],
            cons=["Verify specifications before purchasing"],
            offers=["Compare prices across multiple retailers for best deals"],
            verdict="Research recommended before buying",
            short_title=product_name,
            highlights=[]
        )


def analyze_product(product: ProductData) -> AnalysisResult:
    prompt = f"""Analyze this e-commerce product and return ONLY a valid JSON object — no explanation, no markdown:

Product:
- Title: {product.title}
- Price: {product.price} {product.currency}
- Availability: {product.availability}
- Rating: {product.rating}
- Reviews: {product.review_count}
- Seller: {product.seller}

{{
    "pros": ["specific pro based on data 1", "specific pro 2", "specific pro 3"],
    "cons": ["specific concern 1", "specific concern 2"],
    "offers": ["saving tip 1", "saving tip 2"],
    "verdict": "brief verdict like Looks good! or Check carefully",
    "short_title": "concise 4-6 word product name",
    "highlights": ["key spec from title 1", "key spec 2", "key spec 3"]
}}"""

    try:
        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        parsed = _safe_parse(response)

        pros = parsed.get("pros") or []
        cons = parsed.get("cons") or []

        return AnalysisResult(
            product=product,
            pros=pros if pros else ["Product available from a listed seller"],
            cons=cons if cons else ["Limited review data available"],
            offers=parsed.get("offers") or [],
            verdict=parsed.get("verdict") or "Check carefully before purchasing",
            short_title=parsed.get("short_title") or product.title,
            highlights=parsed.get("highlights") or []
        )

    except Exception as e:
        print(f"Error during AI analysis: {e}")
        return AnalysisResult(
            product=product,
            pros=["Product is listed and available for purchase"],
            cons=["Could not retrieve detailed AI analysis"],
            offers=["Compare with similar products before buying"],
            verdict="Check carefully before purchasing",
            short_title=product.title,
            highlights=[]
        )

def compare_products(p1: AnalysisResult, p2: AnalysisResult) -> ComparisonResult:
    prompt = f"""Compare these two products and return ONLY a valid JSON object — no explanation, no markdown.

Product 1: {p1.product.title} (Price: {p1.product.price} {p1.product.currency}, Rating: {p1.product.rating})
Product 2: {p2.product.title} (Price: {p2.product.price} {p2.product.currency}, Rating: {p2.product.rating})

Provide exactly 4-5 comparison points. The winner for each point should be "p1", "p2", or "tie".
The winner_verdict should be a punchy, engaging 1-2 sentence final verdict on which to buy.

{{
  "comparison_points": [
    {{
      "label": "Price",
      "winner": "p1",
      "p1_value": "$10",
      "p2_value": "$12"
    }},
    {{
      "label": "Value",
      "winner": "tie",
      "p1_value": "Good",
      "p2_value": "Good"
    }}
  ],
  "winner_verdict": "Product 1 is the clear winner because..."
}}"""

    try:
        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        parsed = _safe_parse(response)
        
        points = parsed.get("comparison_points") or []
        verdict = parsed.get("winner_verdict") or "Both products have their merits, choose based on your specific needs."
        
        return ComparisonResult(
            comparison_points=points,
            winner_verdict=verdict
        )
    except Exception as e:
        print(f"Error during AI comparison: {e}")
        return ComparisonResult(
            comparison_points=[
                {"label": "Comparison Unavailable", "winner": "tie", "p1_value": "-", "p2_value": "-"}
            ],
            winner_verdict="Could not generate AI comparison."
        )
