#!/usr/bin/env python3
"""Lees een GeoJSON-bestand en pas de property 'g' (jaartal als string) aan.

Regels:
  - features met c = "0402" of c = "1696" krijgen g = "2026";
  - de feature met c = "10402" krijgt g = "2027" en c wordt "0402".

Gebruik:
    python add_g.py invoer.geojson
    python add_g.py invoer.geojson -o uitvoer.geojson
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

YEAR_PROP = "g"
CODE_PROP = "c"

SET_2026 = ("0402", "1696")     # deze codes krijgen g = "2026"
SET_2027 = "10402"              # deze code krijgt g = "2027" en wordt 0402
NEW_CODE_FOR_2027 = "0402"

COMPACT = (",", ":")            # geen spaties, geen regels

def normalise_code(value):
    """Code als string met voorloopnullen ('402' -> '0402'), of None."""
    if value is None:
        return None
    text = str(value).strip()
    if text.isdigit() and len(text) < 4:
        text = text.zfill(4)
    return text


def main(argv=None):
    parser = argparse.ArgumentParser(
        description="Zet property 'g' op features met c=0402 en c=1696 (2026) "
                    "en op de feature met c=10402 (2027, code wordt 0402)."
    )
    parser.add_argument("input", type=Path, help="pad naar het GeoJSON-bestand")
    parser.add_argument(
        "-o", "--output", type=Path,
        help="pad voor het resultaat (standaard: <naam>_updated.geojson)",
    )
    args = parser.parse_args(argv)

    with args.input.open(encoding="utf-8") as handle:
        data = json.load(handle)

    if data.get("type") != "FeatureCollection":
        sys.exit(f"Fout: verwacht een FeatureCollection, gevonden: {data.get('type')!r}")

    counts = {"2026": 0, "2027": 0}

    for feature in data.get("features") or []:
        properties = feature.get("properties") or {}
        code = normalise_code(properties.get(CODE_PROP))

        if code == SET_2027:
            properties[CODE_PROP] = NEW_CODE_FOR_2027
            properties[YEAR_PROP] = "2027"
            counts["2027"] += 1
        elif code in SET_2026:
            properties[YEAR_PROP] = "2026"
            counts["2026"] += 1

        feature["properties"] = properties

    output = args.output or args.input.with_name(args.input.stem + "_updated.geojson")
    with output.open("w", encoding="utf-8") as handle:
        json.dump(data, handle, ensure_ascii=False, separators=COMPACT)
        handle.write("\n")

    print(f"{counts['2026']} feature(s) met g=\"2026\", "
          f"{counts['2027']} feature(s) met g=\"2027\" -> {output}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
