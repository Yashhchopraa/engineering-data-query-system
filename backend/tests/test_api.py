import unittest

from fastapi.testclient import TestClient

from backend.app.main import app


class ApiSmokeTests(unittest.TestCase):
    def setUp(self):
        client = TestClient(app)
        self.client = client.__enter__()
        self.addCleanup(client.__exit__, None, None, None)

    def test_health_reports_running(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["status"], "running")

    def test_query_returns_only_piping_valves(self):
        response = self.client.get(
            "/api/query", params={"discipline": "Piping", "component_type": "Valve"}
        )
        self.assertEqual(response.status_code, 200)
        payload = response.json()
        self.assertGreater(payload["count"], 0)
        self.assertEqual(payload["count"], len(payload["components"]))
        self.assertEqual(
            payload["component_ids"],
            [component["component_id"] for component in payload["components"]],
        )
        for component in payload["components"]:
            self.assertEqual(component["discipline"], "Piping")
            self.assertEqual(component["component_type"], "Valve")

    def test_unknown_component_returns_not_found(self):
        response = self.client.get("/api/components/nonexistent-smoke-test-id")
        self.assertEqual(response.status_code, 404)


if __name__ == "__main__":
    unittest.main()
