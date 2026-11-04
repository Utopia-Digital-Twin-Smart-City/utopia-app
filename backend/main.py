from fastapi import FastAPI, HTTPException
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

@app.get("/sensor-data/")
async def get_sensor_data(data: SensorData):
    sensor_value = data.value
    time = data.datetime
    print(f'in {time} the data was {sensor_value}')
