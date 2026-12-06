import os
import asyncpg
import dotenv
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

dotenv.load_dotenv()

conn_pool: Optional[asyncpg.Pool] = None


async def init_postgres() -> None:
    global conn_pool
    try:
        conn_pool = await asyncpg.create_pool(
            dsn=os.getenv("DATABASE_URL"), min_size=1, max_size=10
        )
    except Exception as e:
        raise


async def get_postgres() -> asyncpg.Pool:
    global conn_pool
    if conn_pool is None:
        raise ConnectionError("PostgreSQL connection pool is not initialized.")
    try:
        return conn_pool
    except Exception as e:
        raise


async def close_postgres() -> None:
    global conn_pool
    if conn_pool is not None:
        try:
            await conn_pool.close()
        except Exception as e:
            raise
    else:
        raise ConnectionError("PostgreSQL connection pool is not initialized.")

@app.post("/sensors")
async def create_sensor(
    sensor: SensorCreate = Body(...), db: Pool = Depends(get_postgres)
):
    insert_query = """
    INSERT INTO sensors (sensor_type, description, location)
    VALUES ($1, $2, $3)
    RETURNING sensor_id;
    """

    async with db.acquire() as conn:
        sensor_id = await conn.fetchval(
            insert_query, sensor.sensor_type, sensor.description, sensor.location
        )

    if sensor_id is None:
        raise HTTPException(status_code=500, detail="Failed to create sensor")

    return {"sensor_id": sensor_id, "message": "Sensor created successfully."}

