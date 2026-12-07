import os
import asyncpg
import dotenv
from typing import Optional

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
