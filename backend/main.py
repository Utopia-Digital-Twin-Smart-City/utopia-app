from fastapi import FastAPI
from pydantic import BaseModel
from datetime import datetime, date
from typing import List

app = FastAPI()

class SensorData(BaseModel):
    value: float
    timestamp: datetime

class SensorDataBatch(BaseModel):
    data: List[SensorData]

class SensorCreate(BaseModel):
    sensor_type: str
    description: str
    location: str

class SensorDailyStatsResponse(BaseModel):
    day: date
    sensor_id: int
    avg_value: float
    min_value: float
    max_value: float
    reading_count: int
    median_value: float
