"""Backend API tests for REVAA CONSTRUCTION.

Covers:
- GET /api/ root health
- POST/GET /api/status
- POST/GET /api/contact (validation, persistence, ordering, _id exclusion)
"""
import os
import time
import pytest
import requests
from dotenv import load_dotenv
from pathlib import Path

# Load frontend .env to get the public REACT_APP_BACKEND_URL (what user sees)
load_dotenv(Path(__file__).resolve().parents[2] / "frontend" / ".env")

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
assert BASE_URL, "REACT_APP_BACKEND_URL must be set"
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# -------- Root --------
class TestRoot:
    def test_root_returns_200_with_message(self, client):
        r = client.get(f"{API}/", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert "message" in data
        assert isinstance(data["message"], str) and len(data["message"]) > 0


# -------- Status --------
class TestStatus:
    def test_post_status_creates_and_returns_record(self, client):
        payload = {"client_name": "TEST_status_client"}
        r = client.post(f"{API}/status", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["client_name"] == "TEST_status_client"
        assert "id" in data and isinstance(data["id"], str)
        assert "timestamp" in data

    def test_get_status_returns_list(self, client):
        r = client.get(f"{API}/status", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        # _id must not leak
        for row in data:
            assert "_id" not in row


# -------- Contact --------
class TestContact:
    def test_post_contact_full_payload(self, client):
        payload = {
            "name": "TEST_Alex Morgan",
            "email": "test_alex@example.com",
            "company": "TEST_Studio AM",
            "project_type": "Arena",
            "budget": "$5M – $25M",
            "message": "Looking to build a futuristic 12k seat basketball arena.",
        }
        r = client.post(f"{API}/contact", json=payload, timeout=20)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["name"] == payload["name"]
        assert data["email"] == payload["email"]
        assert data["company"] == payload["company"]
        assert data["project_type"] == payload["project_type"]
        assert data["budget"] == payload["budget"]
        assert data["message"] == payload["message"]
        assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
        assert "timestamp" in data

    def test_post_contact_minimal_required_fields(self, client):
        payload = {
            "name": "TEST_Minimal User",
            "email": "test_minimal@example.com",
            "message": "Quick hello from minimal payload.",
        }
        r = client.post(f"{API}/contact", json=payload, timeout=20)
        assert r.status_code == 200, r.text
        data = r.json()
        assert data["company"] is None
        assert data["project_type"] is None
        assert data["budget"] is None

    @pytest.mark.parametrize("missing", ["name", "email", "message"])
    def test_post_contact_missing_required_returns_422(self, client, missing):
        payload = {
            "name": "TEST_X",
            "email": "test_x@example.com",
            "message": "Hello there general",
        }
        payload.pop(missing)
        r = client.post(f"{API}/contact", json=payload, timeout=15)
        assert r.status_code == 422, f"{missing} missing should 422, got {r.status_code}: {r.text}"

    def test_post_contact_invalid_email_returns_422(self, client):
        payload = {
            "name": "TEST_BadEmail",
            "email": "not-an-email",
            "message": "Trying with invalid email format.",
        }
        r = client.post(f"{API}/contact", json=payload, timeout=15)
        assert r.status_code == 422, r.text

    def test_post_contact_short_message_returns_422(self, client):
        payload = {
            "name": "TEST_Short",
            "email": "test_short@example.com",
            "message": "hi",  # min_length=5
        }
        r = client.post(f"{API}/contact", json=payload, timeout=15)
        assert r.status_code == 422

    def test_get_contact_returns_sorted_list_without_mongo_id(self, client):
        # Insert two records to verify ordering
        first = {
            "name": "TEST_First",
            "email": "test_first@example.com",
            "message": "First submission for ordering test.",
        }
        second = {
            "name": "TEST_Second",
            "email": "test_second@example.com",
            "message": "Second submission for ordering test.",
        }
        r1 = client.post(f"{API}/contact", json=first, timeout=15)
        assert r1.status_code == 200
        time.sleep(1.1)
        r2 = client.post(f"{API}/contact", json=second, timeout=15)
        assert r2.status_code == 200

        r = client.get(f"{API}/contact", timeout=20)
        assert r.status_code == 200
        rows = r.json()
        assert isinstance(rows, list)
        assert len(rows) >= 2

        # No mongo _id leaking
        for row in rows:
            assert "_id" not in row
            assert "id" in row
            assert "timestamp" in row

        # Ordering desc by timestamp
        timestamps = [row["timestamp"] for row in rows]
        assert timestamps == sorted(timestamps, reverse=True), "Contacts must be sorted desc by timestamp"

        # The 'second' record must appear before 'first' in the list
        emails_in_order = [row["email"] for row in rows]
        idx_second = emails_in_order.index("test_second@example.com")
        idx_first = emails_in_order.index("test_first@example.com")
        assert idx_second < idx_first
