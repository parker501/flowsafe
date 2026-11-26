"""Refresh the FLOWSAFE demo data end-to-end, then inject it into the site.

Run this right before a demo/presentation so every timestamp ("x h ago",
report activity, the 48 h hazard filter) is relative to NOW:

    python refresh_demo.py
    python refresh_demo.py <path-to-flowsafe-db>   # override the pipeline folder

Pipeline: re-seed the SQLite DB (fresh 72 h storm ending now) -> export JSON
-> regenerate the compact web payload -> inject it into home.js / floodmap.js
/ data-trends.js. Then just hard-refresh the browser (Ctrl + F5).

The site folder is derived from THIS script's location, so the script works
on any machine as long as it stays in the site root.
"""
import subprocess
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parent  # this script lives in the site root
# default pipeline folder (override: `python refresh_demo.py <path>`)
FLOW = (
    Path(sys.argv[1])
    if len(sys.argv) > 1
    else Path(r"C:\Users\Maximillian\.zcode\workspace\default\flowsafe-db")
)
TMP = FLOW / "webdata.tmp.js"


def run(cmd, cwd=None):
    print("+", " ".join(str(c) for c in cmd))
    subprocess.run(cmd, cwd=cwd, check=True)


def main():
    if not (FLOW / "main.py").exists():
        sys.exit(f"!! pipeline folder not found: {FLOW}\n   pass it explicitly: python refresh_demo.py <path-to-flowsafe-db>")
    if not (SITE / "js").exists():
        sys.exit(f"!! site folder not found next to this script: {SITE}")

    (FLOW / "flowsafe.db").unlink(missing_ok=True)
    run([sys.executable, "main.py", "init"], cwd=FLOW)
    run([sys.executable, "main.py", "seed"], cwd=FLOW)
    run([sys.executable, "main.py", "export"], cwd=FLOW)
    res = subprocess.run(
        [sys.executable, "tools/make_web_data.py"], cwd=FLOW,
        capture_output=True, text=True, check=True,
    )
    TMP.write_text(res.stdout.strip(), encoding="utf-8")
    print("payload:", TMP.stat().st_size, "bytes")

    payload = TMP.read_text(encoding="utf-8").strip()
    import re
    pat = re.compile(r"const DATA = [\s\S]*?\n/\* -+ i18n")
    for name in ["home.js", "floodmap.js", "data-trends.js"]:
        p = SITE / "js" / name
        text = p.read_text(encoding="utf-8")
        new, n = pat.subn(
            lambda m: "const DATA = " + payload + ";\n\n/* ---------------- i18n",
            text,
            count=1,
        )
        if n != 1:
            print(f"!! {name}: DATA block not found — skipped")
            continue
        p.write_text(new, encoding="utf-8")
        print(f"  {name}: injected ({p.stat().st_size:,} bytes)")
    print("\nDone. Hard-refresh the browser (Ctrl + F5).")


if __name__ == "__main__":
    main()
