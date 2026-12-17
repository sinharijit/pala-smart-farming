import uuid
from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from app.schemas import (
    Advisory,
    AnalyzeRequest,
    AnalyzeResponse,
    ChatRequest,
    ChatResponse,
    FarmerProfile,
    RiskItem,
    SourceReference,
    WeatherData,
)
from app.services.weather import fetch_weather

app = FastAPI(title="PALA Backend API", version="0.1.0")

# Allow React frontend (local dev) to call this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Tighten this to your Amplify URL when deploying
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Temporary in-memory farmer profile (we'll swap this for DynamoDB later)
MOCK_PROFILE = FarmerProfile(
    user_id="farmer_001",
    name="Example Farmer",
    phone="+91XXXXXXXXXX",
    state="West Bengal",
    district="Paschim Bardhaman",
    preferred_language="en",
    crops=["potato", "rice"],
)


@app.get("/api/health")
async def health_check():
    return {"status": "ok", "service": "pala-backend"}


@app.get("/api/weather", response_model=WeatherData)
async def get_weather(
    latitude: float = Query(..., description="Latitude of the farm"),
    longitude: float = Query(..., description="Longitude of the farm"),
):
    try:
        return await fetch_weather(latitude, longitude)
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Weather fetch failed: {e}")


@app.post("/api/analyze", response_model=AnalyzeResponse)
async def analyze_crop(request: AnalyzeRequest):
    # 1. Fetch real live weather from Open-Meteo
    try:
        weather = await fetch_weather(
            request.location.latitude, request.location.longitude
        )
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Weather fetch failed: {e}")

    # 2. Mock AI response (matches Developer 2's frozen API contract)
    request_id = str(uuid.uuid4())[:8]
    risk_type = "frost" if weather.minimum_temperature < 8 else "heat"

    if request.language == "bn":
        explanation = (
            f"পূর্বাভাসিত তাপমাত্রা ({weather.minimum_temperature}°C থেকে "
            f"{weather.maximum_temperature}°C) আপনার {request.crop} ফসলের জন্য পর্যবেক্ষণে রাখা উচিত।"
        )
        summary = "আপনার ফসলের বর্তমান অবস্থা মোটামুটি অনুকূল, তবে আবহাওয়ার দিকে নজর রাখা প্রয়োজন।"
        recs = [
            "প্রতিদিনের আবহাওয়ার পূর্বাভাস পর্যবেক্ষণ করুন।",
            "জমিতে সঠিক জল নিষ্কাশনের ব্যবস্থা রাখুন এবং স্থানীয় কৃষি বিশেষজ্ঞের পরামর্শ নিন।",
        ]
    elif request.language == "hi":
        explanation = (
            f"अनुमानित तापमान ({weather.minimum_temperature}°C से "
            f"{weather.maximum_temperature}°C) की निगरानी आपकी {request.crop} फसल के लिए आवश्यक है।"
        )
        summary = "आपकी फसल की वर्तमान स्थिति सामान्य है, लेकिन मौसम पर नजर रखें।"
        recs = [
            "दैनिक मौसम पूर्वानुमान की निगरानी जारी रखें।",
            "खेत में उचित जल निकासी रखें और स्थानीय कृषि विशेषज्ञ की सलाह लें।",
        ]
    else:
        explanation = (
            f"Forecast temperatures ({weather.minimum_temperature}°C to "
            f"{weather.maximum_temperature}°C) should be monitored for "
            f"{request.crop} in the {request.growth_stage} stage."
        )
        summary = f"Current conditions for your {request.crop} crop look manageable, with moderate weather watch."
        recs = [
            "Continue monitoring the daily weather forecast.",
            "Ensure proper field drainage and follow local agricultural expert guidance.",
        ]

    mock_risks = [
        RiskItem(
            type=risk_type,
            severity="moderate",
            score=55,
            explanation=explanation,
        )
    ]

    mock_advisory = Advisory(
        language=request.language,
        summary=summary,
        recommendations=recs,
    )

    return AnalyzeResponse(
        request_id=request_id,
        crop=request.crop,
        growth_stage=request.growth_stage,
        language=request.language,
        weather=weather,
        overall_status="warning",
        risks=mock_risks,
        advisory=mock_advisory,
        sources=[],
    )


@app.post("/api/chat", response_model=ChatResponse)
async def chat_assistant(request: ChatRequest):
    return ChatResponse(
        answer=(
            f"[Mock AI Answer in '{request.language}'] You asked: "
            f"'{request.question}'. Real RAG answers from agricultural "
            "research documents will plug in here."
        ),
        language=request.language,
        sources=[
            SourceReference(
                title="ICAR General Advisory (Mock)",
                reference="document_001",
            )
        ],
    )


@app.get("/api/auth/profile", response_model=FarmerProfile)
async def get_profile():
    return MOCK_PROFILE


@app.put("/api/auth/profile", response_model=FarmerProfile)
async def update_profile(profile: FarmerProfile):
    global MOCK_PROFILE
    MOCK_PROFILE = profile
    return MOCK_PROFILE