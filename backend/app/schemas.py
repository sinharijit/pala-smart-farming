from typing import List, Optional
from pydantic import BaseModel, Field


# --- 1. Location & Weather ---
class Location(BaseModel):
    latitude: float
    longitude: float


class WeatherData(BaseModel):
    minimum_temperature: float
    maximum_temperature: float
    humidity: float
    rainfall_mm: float
    wind_speed_kmh: float


# --- 2. Frontend -> Backend (/api/analyze) ---
class AnalyzeRequest(BaseModel):
    location: Location
    crop: str
    growth_stage: str
    language: str = "en"
    sowing_date: Optional[str] = None


# --- 3. Backend -> AI Engine ---
class AIEngineRequest(BaseModel):
    request_id: str
    crop: str
    growth_stage: str
    language: str
    weather: WeatherData
    question: Optional[str] = None


# --- 4. AI Engine -> Backend ---
class RiskItem(BaseModel):
    type: str
    severity: str
    score: int = Field(..., ge=0, le=100)
    explanation: str


class Advisory(BaseModel):
    language: str
    summary: str
    recommendations: List[str]


class SourceReference(BaseModel):
    title: str
    reference: str


class AIEngineResponse(BaseModel):
    request_id: str
    overall_status: str
    risks: List[RiskItem]
    advisory: Advisory
    sources: List[SourceReference] = []


# --- 5. Backend -> Frontend (Combined result) ---
class AnalyzeResponse(BaseModel):
    request_id: str
    crop: str
    growth_stage: str
    language: str
    weather: WeatherData
    overall_status: str
    risks: List[RiskItem]
    advisory: Advisory
    sources: List[SourceReference] = []


# --- 6. Chat Endpoint (/api/chat) ---
class ChatRequest(BaseModel):
    question: str
    language: str = "en"
    crop: Optional[str] = None


class ChatResponse(BaseModel):
    answer: str
    language: str
    sources: List[SourceReference] = []


# --- 7. Farmer Profile (/api/auth/profile) ---
class FarmerProfile(BaseModel):
    user_id: str
    name: str
    phone: str
    state: str
    district: str
    preferred_language: str = "en"
    crops: List[str] = []