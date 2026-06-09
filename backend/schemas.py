from pydantic import BaseModel
from typing import List, Optional

class ProductRequest(BaseModel):
    url: str

class ProductData(BaseModel):
    url: str
    title: Optional[str]
    price: Optional[str]
    currency: Optional[str]
    availability: Optional[str]
    rating: Optional[str]
    review_count: Optional[str]
    seller: Optional[str]
    image_url: Optional[str]

class AnalysisResult(BaseModel):
    product: ProductData
    pros: List[str]
    cons: List[str]
    verdict: str
    offers: Optional[List[str]] = []
    short_title: Optional[str] = None
    highlights: Optional[List[str]] = []

class ComparisonPoint(BaseModel):
    label: str
    winner: str
    p1_value: str
    p2_value: str

class ComparisonResult(BaseModel):
    comparison_points: List[ComparisonPoint]
    winner_verdict: str

class ComparisonRequest(BaseModel):
    p1: AnalysisResult
    p2: AnalysisResult
