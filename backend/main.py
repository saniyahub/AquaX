from  fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from datetime import datetime
from typing import List, Optional
import json
import os

app = FastAPI(title="AquaX Backend", version="1.0.0")

# Enable CORS for all origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)

# Simple file-based storage for demo
DATA_FILE = "savings_data.json"

def load_data():
    if os.path.exists(DATA_FILE):
        with open(DATA_FILE, 'r') as f:
            return json.load(f)
    return []

def save_data(data):
    with open(DATA_FILE, 'w') as f:
        json.dump(data, f, indent=2)

class SavingsInput(BaseModel):
    baseline: float
    actual: float
    user_id: Optional[str] = "anonymous"

class SavingsOutput(BaseModel):
    water_saved_liters: float
    reward_points: int
    co2_saved_kg: float
    message: str

@app.get("/")
async def root():
    return {"message": "AquaX Backend API", "status": "running"}

@app.post("/calculate_savings", response_model=SavingsOutput)
async def calculate_savings(data: SavingsInput):
    water_saved = max(0, data.baseline - data.actual)
    reward_points = int(water_saved / 50)
    co2_saved = water_saved * 0.0003
    
    buckets = int(water_saved / 40)
    message = f"You saved {water_saved:.0f}L = {buckets} buckets of water = {reward_points} points"
    
    # Save to file
    records = load_data()
    record = {
        "user_id": data.user_id,
        "baseline": data.baseline,
        "actual": data.actual,
        "saved": water_saved,
        "reward_points": reward_points,
        "co2_saved": co2_saved,
        "timestamp": datetime.now().isoformat()
    }
    records.append(record)
    save_data(records)
    
    return SavingsOutput(
        water_saved_liters=water_saved,
        reward_points=reward_points,
        co2_saved_kg=round(co2_saved, 4),
        message=message
    )

@app.get("/user_savings/{user_id}")
async def get_user_savings(user_id: str):
    records = load_data()
    user_records = [r for r in records if r.get("user_id") == user_id]
    
    total_saved = sum(r.get("saved", 0) for r in user_records)
    total_points = sum(r.get("reward_points", 0) for r in user_records)
    total_co2 = sum(r.get("co2_saved", 0) for r in user_records)
    
    return {
        "user_id": user_id,
        "total_water_saved": total_saved,
        "total_points": total_points,
        "total_co2_saved": round(total_co2, 4),
        "records_count": len(user_records),
        "history": [
            {
                "date": r.get("timestamp", "")[:10],
                "saved": r.get("saved", 0),
                "points": r.get("reward_points", 0)
            } for r in user_records[-10:]
        ]
    }

@app.get("/city_report")
async def get_city_report():
    records = load_data()
    
    total_saved = sum(r.get("saved", 0) for r in records)
    total_co2 = sum(r.get("co2_saved", 0) for r in records)
    
    user_totals = {}
    for r in records:
        user_id = r.get("user_id", "anonymous")
        if user_id not in user_totals:
            user_totals[user_id] = 0
        user_totals[user_id] += r.get("saved", 0)
    
    top_savers = sorted(user_totals.items(), key=lambda x: x[1], reverse=True)[:3]
    
    return {
        "total_water_saved_liters": round(total_saved, 2),
        "total_co2_saved_kg": round(total_co2, 4),
        "families_served": int(total_saved / 200),
        "total_users": len(user_totals),
        "top_savers": [
            {"user_id": user, "saved": round(saved, 2)} 
            for user, saved in top_savers
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
 