"""Read-only smoke probe for Vastu Draw live 1.0.7 (P10 / CL-VDRW-058 new row).
Project VDRW. Only HTTP GET requests. Browser-style User-Agent, as the coordinator asked.
Writes a plain-text report to the path given as argv[1]."""
import sys
import urllib.request
import urllib.error
import datetime

BASE = "https://vastu-draw.pages.dev"
UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/120.0 Safari/537.36")

# Each probe: path, expected status, optional text that must appear in the body.
PROBES = [
    ("/", 200, "v{V}"),
    ("/version.json", 200, '"{V}"'),
    ("/privacy", 200, "Privacy"),
    ("/terms", 200, "Terms"),
    ("/robots.txt", 200, "User-agent"),
    ("/sitemap.xml", 200, "<urlset"),
    ("/vendor/LICENSES.txt", 200, ""),
    ("/docs/", 404, ""),
    ("/e2e/", 404, ""),
    ("/package.json", 404, ""),
]


class NoRedirect(urllib.request.HTTPRedirectHandler):
    # Do not follow redirects: we want the first status the server gives.
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


opener = urllib.request.build_opener(NoRedirect)


def fetch(path):
    req = urllib.request.Request(BASE + path, headers={"User-Agent": UA})
    try:
        with opener.open(req, timeout=30) as r:
            return r.status, r.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace") if e.fp else ""
        return e.code, body


def main(out_path, version="1.0.7"):
    now = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    lines = [f"VDRW live smoke probe (read-only GET), run {now} UTC", f"Base: {BASE}", ""]
    passed = 0
    for path, want, must in PROBES:
        must = must.replace("{V}", version)
        status, body = fetch(path)
        ok = status == want and (must in body if must else True)
        passed += ok
        lines.append(f"{'PASS' if ok else 'FAIL'}  {path:<24} status {status} (want {want})"
                     + (f"  contains {must!r}: {must in body}" if must else ""))
    # Header/link check on the home page: the notices link must be present.
    _, home = fetch("/")
    notices = 'href="vendor/LICENSES.txt"' in home
    passed += notices
    lines.append(f"{'PASS' if notices else 'FAIL'}  header notices link present on /")
    total = len(PROBES) + 1
    lines.append("")
    lines.append(f"Count: {passed} of {total} probes passed.")
    # Relay route is recorded for information only: 404 until the owner deploys the relay.
    rs, _ = fetch("/r/abcdef0123456789abcdef0123456789")
    lines.append(f"INFO  /r/... relay route status {rs} (404 expected until owner deploys the relay; not counted)")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")
    print("\n".join(lines))


if __name__ == "__main__":
    # usage: live-probe.py <report path> [expected version, default 1.0.7]
    main(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "1.0.7")
