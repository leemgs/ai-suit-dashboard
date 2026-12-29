"""Offline regression tests: no upstream requests or backend initialization."""
import ast
from pathlib import Path
import sys
import types
import unittest
from unittest.mock import Mock, patch

ROOT = Path(__file__).resolve().parents[1]


class RequestException(Exception):
    pass


class LiveCasesTest(unittest.TestCase):
    def setUp(self):
        # Test the collector without requiring network dependencies.
        self.requests = types.SimpleNamespace(
            get=Mock(), exceptions=types.SimpleNamespace(RequestException=RequestException)
        )
        collector = {}
        with patch.dict(sys.modules, {"requests": self.requests}):
            exec(compile((ROOT / "collector/courtlistener.py").read_text(), "courtlistener.py", "exec"), collector)
        self.fetch = collector["fetch_cases"]
        self.unavailable = collector["CourtListenerUnavailable"]

        # Compile only the actual endpoint, without initializing database/Gemini.
        import os
        from typing import Optional
        class HTTPException(Exception):
            def __init__(self, status_code, detail):
                self.status_code = status_code
                self.detail = detail
        self.HTTPException = HTTPException
        self.csv = Mock(return_value=[{"example": "synthetic"}])
        self.api = Mock(side_effect=lambda: self.fetch())
        node = next(n for n in ast.parse((ROOT / "backend/main.py").read_text()).body
                    if isinstance(n, ast.FunctionDef) and n.name == "get_cases")
        node.decorator_list = []
        ns = dict(Optional=Optional, Query=lambda *a, **kw: None, HTTPException=HTTPException,
                  CourtListenerUnavailable=self.unavailable, build_from_api=self.api,
                  build_from_csv=self.csv, get_data_dir=lambda: "/synthetic",
                  resolve_data_file=lambda d, f: "/synthetic/" + f, os=os)
        exec(compile(ast.Module(body=[node], type_ignores=[]), "get_cases.py", "exec"), ns)
        self.endpoint = ns["get_cases"]

    def test_http_errors_and_timeout(self):
        for label in ("timeout", "403", "429"):
            self.requests.get.reset_mock(side_effect=True)
            response = Mock()
            if label == "timeout":
                self.requests.get.side_effect = RequestException(label)
            else:
                response.raise_for_status.side_effect = RequestException(label)
                self.requests.get.return_value = response
            with self.subTest(label=label), self.assertRaises(self.HTTPException) as cm:
                self.endpoint(None)
            self.assertEqual(cm.exception.status_code, 502)

    def test_invalid_json(self):
        self.requests.get.return_value.json.side_effect = ValueError("invalid JSON")
        with self.assertRaises(self.HTTPException) as cm:
            self.endpoint(None)
        self.assertEqual(cm.exception.status_code, 502)

    def test_invalid_results(self):
        for payload in (None, {}, {"results": None}, {"results": {}}, {"results": ["bad"]}):
            self.requests.get.return_value.json.return_value = payload
            with self.subTest(payload=payload), self.assertRaises(self.HTTPException) as cm:
                self.endpoint(None)
            self.assertEqual(cm.exception.status_code, 502)

    def test_valid_empty_is_success(self):
        self.requests.get.return_value.json.return_value = {"results": []}
        self.assertEqual(self.endpoint(None),
                         {"source": "api", "query": "artificial intelligence", "count": 0, "data": []})

    def test_csv_separate(self):
        self.requests.get.side_effect = RequestException("should not be called")
        with patch("os.path.exists", return_value=True):
            self.assertEqual(self.endpoint("example.csv"),
                             {"source": "csv", "file": "example.csv", "count": 1,
                              "data": [{"example": "synthetic"}]})
        self.api.assert_not_called()
        self.requests.get.assert_not_called()


if __name__ == "__main__":
    unittest.main()
