import os
import sys
import unittest

sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from backend.paths import resolve_data_file


class ResolveDataFileTest(unittest.TestCase):
    def test_plain_csv_name(self):
        self.assertEqual(
            resolve_data_file("/srv/data", "aisuit_20260526_1050.csv"),
            os.path.join("/srv/data", "aisuit_20260526_1050.csv"),
        )

    def test_rejects_traversal_and_other_files(self):
        for name in ["../backend/main.py", "../data/x.csv", "/etc/passwd",
                     "sub/x.csv", "x.txt", "", None, ".."]:
            self.assertIsNone(resolve_data_file("/srv/data", name), name)

    def test_existing_dataset_resolves(self):
        root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
        data_dir = os.path.join(root, "data")
        for name in os.listdir(data_dir):
            if name.endswith(".csv"):
                self.assertTrue(os.path.exists(resolve_data_file(data_dir, name)))


if __name__ == "__main__":
    unittest.main()
