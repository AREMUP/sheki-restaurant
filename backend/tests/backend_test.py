"""Backend tests for Şəki Restoranı API"""
import os
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://seki-lezzet.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---- Health ----
class TestHealth:
    def test_root_ok(self, client):
        r = client.get(f"{API}/")
        assert r.status_code == 200
        data = r.json()
        assert data.get("status") == "ok"
        assert "Şəki" in data.get("message", "") or "message" in data


# ---- Status (existing) ----
class TestStatus:
    def test_post_status(self, client):
        r = client.post(f"{API}/status", json={"client_name": "TEST_client"})
        assert r.status_code == 200
        data = r.json()
        assert data["client_name"] == "TEST_client"
        assert "id" in data and "timestamp" in data

    def test_get_status(self, client):
        r = client.get(f"{API}/status")
        assert r.status_code == 200
        assert isinstance(r.json(), list)


# ---- Reservations ----
class TestReservations:
    def test_create_reservation_valid(self, client):
        payload = {
            "name": "TEST_Aydin",
            "phone": "+994705021383",
            "guests": 4,
            "date": "2026-02-15",
            "time": "19:30",
            "message": "TEST reservation"
        }
        r = client.post(f"{API}/reservations", json=payload)
        assert r.status_code == 201, r.text
        data = r.json()
        assert data["name"] == "TEST_Aydin"
        assert data["phone"] == "+994705021383"
        assert data["guests"] == 4
        assert data["date"] == "2026-02-15"
        assert data["time"] == "19:30"
        assert "id" in data
        assert "created_at" in data

    def test_create_reservation_invalid_phone(self, client):
        payload = {
            "name": "TEST_Bad",
            "phone": "abc",
            "guests": 2,
            "date": "2026-02-15",
            "time": "19:30",
        }
        r = client.post(f"{API}/reservations", json=payload)
        assert r.status_code == 422, r.text

    def test_create_reservation_empty_name(self, client):
        payload = {
            "name": "",
            "phone": "+994705021383",
            "guests": 2,
            "date": "2026-02-15",
            "time": "19:30",
        }
        r = client.post(f"{API}/reservations", json=payload)
        assert r.status_code == 422, r.text

    def test_create_reservation_missing_fields(self, client):
        r = client.post(f"{API}/reservations", json={"name": "X"})
        assert r.status_code == 422

    def test_create_reservation_invalid_guests(self, client):
        payload = {
            "name": "TEST_Guest",
            "phone": "+994705021383",
            "guests": 99,
            "date": "2026-02-15",
            "time": "19:30",
        }
        r = client.post(f"{API}/reservations", json=payload)
        assert r.status_code == 422

    def test_list_reservations(self, client):
        # ensure at least one exists
        client.post(f"{API}/reservations", json={
            "name": "TEST_List",
            "phone": "+994705021383",
            "guests": 2,
            "date": "2026-02-20",
            "time": "20:00",
        })
        r = client.get(f"{API}/reservations")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) >= 1
        # ensure no mongo _id leaked
        for item in data:
            assert "_id" not in item
        # ensure persistence of the test record
        names = [d.get("name") for d in data]
        assert any(n and n.startswith("TEST_") for n in names)
