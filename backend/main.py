from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from prompt import ALL_SPOTS, build_itinerary

app = FastAPI(title="Gala API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class ItineraryRequest(BaseModel):
    neighborhood: str = Field(default="Any")
    group_size: int = Field(default=2, ge=1, le=20)
    budget: int = Field(default=1000, ge=100)
    vibe: str = Field(default="chill")


@app.get("/api/ping")
def ping():
    return {"status": "ok", "spots": len(ALL_SPOTS)}


@app.get("/api/spots")
def spots():
    return ALL_SPOTS


@app.post("/api/itinerary")
async def generate_itinerary(req: ItineraryRequest):
    try:
        return await build_itinerary(
            req.neighborhood, req.group_size, req.budget, req.vibe
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
