"""Read the deployed checkout's version without modifying Git configuration."""
import logging
import os
import shutil
import subprocess


def read_version(repo_dir):
    if not shutil.which("git"):
        return {"version": "git-not-found", "commit": "unknown", "date": "unknown"}

    repo_dir = os.path.realpath(repo_dir)
    env = dict(os.environ, LC_ALL="C")

    def git(*args):
        return subprocess.check_output(
            ["git", "-c", f"safe.directory={repo_dir}", *args],
            cwd=repo_dir, env=env, stderr=subprocess.STDOUT,
            timeout=5,
        ).decode("utf-8").strip()

    try:
        commit = git("rev-parse", "HEAD")
        version = git("describe", "--tags", "--always", commit)
    except (OSError, subprocess.SubprocessError, UnicodeError) as exc:
        logging.getLogger(__name__).warning("Unable to read Git version: %s", exc)
        return {"version": "unknown", "commit": "unknown", "date": "unknown"}

    try:
        date = git("show", "-s", "--format=%cd",
                   "--date=format:%b %-d %H:%M:%S %Y", commit)
    except (OSError, subprocess.SubprocessError, UnicodeError):
        date = "unknown-date"

    return {"version": version, "commit": commit, "date": date}
