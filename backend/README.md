# FastAPI Backend

### to start developing the backend

first start a python virtual environment
```bash
python -m venv .venv
```

then install the required library from the `requirements.txt` file
```bash
pip install -r requirements.txt
```

to start the backend as a test
```bash
uvicorn main:app --reload
```

### API endpoints
- `POST`  /sensors
  - used to create sensors with IDs
- `POST` /sensor_data/{sensor_id}
  - sends the sensor data to the database
- `GET` /sensor_data/{sensor_id}
  - gets the sensor data from the database
- `GET` /daily-avg/{sensor_id}
  - gets a daily avg from the data sent
