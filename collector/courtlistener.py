import logging
import requests

logger = logging.getLogger(__name__)


class CourtListenerUnavailable(RuntimeError):
    """The upstream service could not return a valid case list."""


def fetch_cases(query="artificial intelligence", page_size=50):
    url = "https://www.courtlistener.com/api/rest/v3/dockets/"
    params = {"search": query, "page_size": page_size}
    try:
        res = requests.get(url, params=params, timeout=10)
        res.raise_for_status()
        payload = res.json()
    except (requests.exceptions.RequestException, ValueError) as exc:
        logger.warning("CourtListener request failed (%s)", type(exc).__name__)
        raise CourtListenerUnavailable("CourtListener service is unavailable.") from exc
    if not isinstance(payload, dict) or not isinstance(payload.get("results"), list) or any(
        not isinstance(row, dict) for row in payload["results"]
    ):
        raise CourtListenerUnavailable("CourtListener returned an invalid case list.")
    return payload["results"]
