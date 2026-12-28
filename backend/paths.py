import os


def resolve_data_file(data_dir, file_name):
    """Return the path of a CSV file directly inside data_dir, or None.

    Rejects names with directory parts (e.g. "../backend/main.py") so that the
    file_name query/body parameter cannot read files outside ./data/.
    """
    if not file_name or os.path.basename(file_name) != file_name:
        return None
    if file_name in (".", "..") or not file_name.lower().endswith(".csv"):
        return None
    return os.path.join(data_dir, file_name)
