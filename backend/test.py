from datetime import date, datetime, timezone
from unittest.mock import AsyncMock, MagicMock
import pytest
from fastapi.testclient import TestClient
from main import app, get_postgres

client = TestClient(app)


@pytest.fixture
def mock_db():
    conn = AsyncMock()
    # conn.transaction() is used as `async with conn.transaction():`
    transaction_cm = MagicMock()
    transaction_cm.__aenter__ = AsyncMock(return_value=None)
    transaction_cm.__aexit__ = AsyncMock(return_value=None)
    conn.transaction = MagicMock(return_value=transaction_cm)

    # db.acquire() is used as `async with db.acquire() as conn:`
    acquire_cm = MagicMock()
    acquire_cm.__aenter__ = AsyncMock(return_value=conn)
    acquire_cm.__aexit__ = AsyncMock(return_value=None)

    pool = MagicMock()
    pool.acquire = MagicMock(return_value=acquire_cm)

    app.dependency_overrides[get_postgres] = lambda: pool
    yield conn
    app.dependency_overrides.clear()


def test_create_sensor(mock_db):
    mock_db.fetchval.return_value = 1

    payload = {
        "sensor_type": "temperature",
        "description": "Boiler room sensor",
        "location": "Building A",
    }
    response = client.post("/sensors", json=payload)

    assert response.status_code == 200
    assert response.json() == {
        "sensor_id": 1,
        "message": "Sensor created successfully.",
    }
    mock_db.fetchval.assert_awaited_once()


def test_create_sensor_invalid_payload(mock_db):
    # Missing required fields ("description", "location")
    response = client.post("/sensors", json={"sensor_type": "temperature"})
    assert response.status_code == 422


def test_stream_single_sensor_data(mock_db):
    payload = {
        "value": 24.6,
        "timestamp": "2026-12-06T20:00:00Z",
    }
    response = client.post("/sensor_data/1", json=payload)

    assert response.status_code == 200
    assert response.json() == {"message": "Sensor data streamed successfully."}
    assert mock_db.execute.await_count == 1


def test_stream_batch_sensor_data(mock_db):
    payload = {
        "data": [
            {"value": 22.1, "timestamp": "2026-12-06T20:00:00Z"},
            {"value": 22.4, "timestamp": "2026-12-06T20:01:00Z"},
            {"value": 22.8, "timestamp": "2026-12-06T20:02:00Z"},
        ]
    }
    response = client.post("/sensor_data/1", json=payload)

    assert response.status_code == 200
    assert response.json() == {"message": "Sensor data streamed successfully."}
    assert mock_db.execute.await_count == 3


def test_get_sensor_graph_data(mock_db):
    mock_db.fetch.return_value = [
        {"value": 21.5, "time": datetime(2026, 12, 6, 20, 0, tzinfo=timezone.utc)},
        {"value": 22.0, "time": datetime(2026, 12, 6, 20, 5, tzinfo=timezone.utc)},
    ]

    response = client.get("/sensor_data/1?limit=50")

    assert response.status_code == 200
    assert response.json() == [
        {"value": 21.5, "timestamp": "2026-12-06T20:00:00Z"},
        {"value": 22.0, "timestamp": "2026-12-06T20:05:00Z"},
    ]
    mock_db.fetch.assert_awaited_once()


def test_get_sensor_graph_data_not_found(mock_db):
    mock_db.fetch.return_value = []

    response = client.get("/sensor_data/999")

    assert response.status_code == 404
    assert response.json() == {"detail": "No data found for this sensor."}


def test_get_sensor_daily_avg(mock_db):
    mock_db.fetch.return_value = [
        {
            "day": date(2026, 12, 6),
            "sensor_id": 1,
            "avg_value": 22.5,
            "min_value": 20.0,
            "max_value": 25.0,
            "reading_count": 100,
            "median_value": 22.4,
            "iqr_value": 1.8,
        }
    ]

    response = client.get("/daily_avg/1")

    assert response.status_code == 200
    assert response.json() == [
        {
            "day": "2026-12-06",
            "sensor_id": 1,
            "avg_value": 22.5,
            "min_value": 20.0,
            "max_value": 25.0,
            "reading_count": 100,
            "median_value": 22.4,
            "iqr_value": 1.8,
        }
    ]


def test_get_sensor_daily_avg_not_found(mock_db):
    mock_db.fetch.return_value = []

    response = client.get("/daily_avg/999")

    assert response.status_code == 404
    assert response.json() == {"detail": "No data found for this sensor."}
