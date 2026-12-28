import os
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from backend.version import read_version


class VersionTest(unittest.TestCase):
    def test_arbitrary_checkout_and_unrelated_tag(self):
        with tempfile.TemporaryDirectory() as directory:
            repo = Path(directory) / "checkout"
            repo.mkdir()
            config = Path(directory) / "global-config"
            with patch.dict(os.environ, {"GIT_CONFIG_GLOBAL": str(config)}):
                def git(*args):
                    return subprocess.check_output(
                        ["git", "-c", "user.name=Test", "-c",
                         "user.email=test@example.invalid", *args],
                        cwd=repo, stderr=subprocess.STDOUT,
                    ).decode().strip()
                git("init")
                git("commit", "--allow-empty", "-m", "first")
                git("tag", "v1")
                first = git("rev-parse", "HEAD")
                git("commit", "--allow-empty", "-m", "second")
                git("tag", "v99")
                git("checkout", "--detach", first)
                self.assertEqual(read_version(repo)["version"], "v1")
                self.assertEqual(read_version(repo)["commit"], first)
                self.assertNotEqual(read_version(repo)["date"], "unknown-date")
                self.assertFalse(config.exists())

    def test_missing_git(self):
        with patch("backend.version.shutil.which", return_value=None):
            self.assertEqual(read_version(".")["version"], "git-not-found")

    def test_missing_checkout(self):
        with tempfile.TemporaryDirectory() as directory:
            self.assertEqual(read_version(Path(directory) / "missing")["commit"], "unknown")
