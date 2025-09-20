#  AquaX Backend API

## Setup
```bash
cd backend
pip install -r requirements.txt
python run.py
```

## Endpoints

### POST /calculate_savings
Input: `{"baseline": 500, "actual": 350, "user_id": "demo"}`
Output: Water saved, points, CO₂ reduction

### GET /user_savings/{user_id}
Returns user's total savings and history

### GET /city_report
Returns city-wide aggregated savings data

Backend runs on http://localhost:8000
 