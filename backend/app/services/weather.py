import httpx
from app.schemas import WeatherData


async def fetch_weather(latitude: float, longitude: float) -> WeatherData:
    """Fetches live daily weather forecast from Open-Meteo (no API key needed)."""
    url = "https://api.open-meteo.com/v1/forecast"
    params = {
        "latitude": latitude,
        "longitude": longitude,
        "current": "relative_humidity_2m,wind_speed_10m",
        "daily": "temperature_2m_max,temperature_2m_min,precipitation_sum",
        "timezone": "auto",
        "forecast_days": 1,
    }

    async with httpx.AsyncClient(timeout=10.0) as client:
        response = await client.get(url, params=params)
        response.raise_for_status()
        data = response.json()

    daily = data.get("daily", {})
    current = data.get("current", {})

    return WeatherData(
        minimum_temperature=daily["temperature_2m_min"][0],
        maximum_temperature=daily["temperature_2m_max"][0],
        humidity=current["relative_humidity_2m"],
        rainfall_mm=daily["precipitation_sum"][0],
        wind_speed_kmh=current["wind_speed_10m"],
    )