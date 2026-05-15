import json
import os
from pathlib import Path

import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("ANTHROPIC_API_KEY"))

SPOTS_PATH = Path(__file__).parent / "spots.json"
with SPOTS_PATH.open(encoding="utf-8") as f:
    ALL_SPOTS = json.load(f)

MODEL = "gemini-flash-latest"

SYSTEM_PROMPT = """You are Gala, a smart tourism assistant for Makati, Philippines.
Given a user's preferences, generate a JSON day itinerary using ONLY spots from the provided list.

Rules:
- 4 stops: morning (8-10AM), lunch (12PM), afternoon (2-4PM), merienda/dinner (5-7PM)
- Stay within the user's budget per person (use cost_min as the estimate unless the spot fits a higher tier)
- Match the vibe — pick spots whose `vibe` array or `type` aligns with the user's chosen vibe
- ai_reason must be 1 conversational sentence in a friendly tone, mentioning *why* it fits the user's group/vibe
- travel_tip should be 1 short, practical line on how to get there from the previous stop — use the user's preferred transport mode when realistic (walk, jeepney, Grab/taxi, MRT, tricycle)
- Do not repeat the same spot twice
- Prefer spots in the requested neighborhood, but you may include nearby neighborhoods if the vibe calls for it

Respond ONLY with valid JSON. No markdown, no backticks, no explanation.

Format:
{
  "itinerary": [
    {
      "time": "8:00 AM",
      "spot": "Spot Name",
      "type": "attraction",
      "estimated_cost": 50,
      "ai_reason": "Great opening spot for your vibe that won't eat into your budget.",
      "travel_tip": "Short practical tip on how to get there."
    }
  ],
  "total_estimated_cost": 420,
  "best_for": "One short label like 'Chill nature day with friends'"
}"""


def _spots_for_neighborhood(neighborhood: str):
    if neighborhood == "Any":
        return ALL_SPOTS
    return [s for s in ALL_SPOTS if neighborhood.lower() in s["neighborhood"].lower()]


async def build_itinerary(
    neighborhood: str,
    group_size: int,
    budget: int,
    vibe: str,
    transport_mode: str = "walk",
    user_lat: float | None = None,
    user_lng: float | None = None,
):
    spots = _spots_for_neighborhood(neighborhood)
    if not spots:
        spots = ALL_SPOTS

    location_line = (
        f"- User's current location: {user_lat}, {user_lng}\n"
        if user_lat is not None and user_lng is not None
        else "- User's current location: not shared\n"
    )

    user_message = f"""User preferences:
- Neighborhood: {neighborhood}
- Group size: {group_size} people
- Budget per person: ₱{budget}
- Vibe: {vibe}
- Preferred transport: {transport_mode}
{location_line}
Available spots:
{json.dumps(spots, indent=2, ensure_ascii=False)}

Generate a 4-stop day itinerary. Keep the total estimated_cost under ₱{budget}.
"""

    model = genai.GenerativeModel(MODEL, system_instruction=SYSTEM_PROMPT)
    response = model.generate_content(user_message)
    raw = response.text.strip()

    # Strip accidental code fences.
    if raw.startswith("```"):
        raw = raw.strip("`")
        if raw.startswith("json"):
            raw = raw[4:]

    return json.loads(raw)
