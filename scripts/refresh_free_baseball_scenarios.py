#!/usr/bin/env python3
"""Build a historical baseball scenario catalog from Retrosheet event files.

Retrosheet supplies game situations and pitch-result sequences. Pitch type,
velocity, movement, spin, and plate location in the output are modeled values,
not observed tracking data.
"""

import argparse
import csv
import hashlib
import io
import json
import random
import re
import urllib.error
import urllib.request
import zipfile
from datetime import datetime, timezone
from pathlib import Path


RETROSHEET_EVENTS = "https://www.retrosheet.org/events/{year}eve.zip"
RETROSHEET_POSTSEASON = "https://www.retrosheet.org/events/{year}post.zip"
RETROSHEET_PARKS = "https://www.retrosheet.org/ballparks.zip"
RETROSHEET_SOURCE = "https://www.retrosheet.org/game.htm"
EVENT_EXTENSIONS = (".EVA", ".EVE", ".EVF", ".EVN", ".EVR")
PITCH_CODES = set("ABCFHIKLMOPQRSTUVXY")
POSITION_NAMES = {
    1: "P",
    2: "C",
    3: "1B",
    4: "2B",
    5: "3B",
    6: "SS",
    7: "LF",
    8: "CF",
    9: "RF",
    10: "DH",
}
FEATURED_POSTSEASON_SCENARIOS = (
    {
        "year": 1988,
        "game_id": "LAN198810150",
        "inning": 9,
        "half": "bottom",
        "title": "1988 World Series · Kirk Gibson's walk-off",
        "blurb": "Los Angeles is down one run in the ninth against Oakland. Keep the rally alive.",
    },
    {
        "year": 1995,
        "game_id": "SEA199510080",
        "inning": 11,
        "half": "bottom",
        "away_score": 5,
        "home_score": 4,
        "title": "1995 ALDS Game 5 · The Double",
        "blurb": "Seattle and New York are still fighting in extras. Bring the winning run home.",
    },
    {
        "year": 2001,
        "game_id": "ARI200111040",
        "inning": 9,
        "half": "bottom",
        "away_score": 2,
        "home_score": 1,
        "title": "2001 World Series Game 7 · Arizona's rally",
        "blurb": "Arizona needs a ninth-inning rally against the defending champions.",
    },
    {
        "year": 2004,
        "game_id": "BOS200410170",
        "inning": 9,
        "half": "bottom",
        "away_score": 4,
        "home_score": 3,
        "title": "2004 ALCS Game 4 · Boston fights back",
        "blurb": "Boston is down a run in the ninth with its season on the line.",
    },
    {
        "year": 2011,
        "game_id": "SLN201110270",
        "inning": 9,
        "half": "bottom",
        "away_score": 7,
        "home_score": 5,
        "title": "2011 World Series Game 6 · St. Louis rallies",
        "blurb": "St. Louis is running out of outs in a must-score ninth inning.",
    },
    {
        "year": 2016,
        "game_id": "CLE201611020",
        "inning": 10,
        "half": "bottom",
        "away_score": 8,
        "home_score": 6,
        "title": "2016 World Series Game 7 · Extra-inning pressure",
        "blurb": "Cleveland has one last chance in a winner-take-all extra inning.",
    },
)

# Broad, intentionally approximate archetypes for game simulation only.
PITCH_PROFILES = (
    ("Four-Seam Fastball", 0.34, (91, 97), (-5, 5), (11, 19), (2050, 2600)),
    ("Sinker", 0.19, (89, 95), (8, 17), (3, 12), (1750, 2400)),
    ("Slider", 0.20, (82, 89), (-15, -5), (-5, 5), (2050, 2850)),
    ("Changeup", 0.15, (81, 88), (8, 16), (3, 12), (1500, 2200)),
    ("Curveball", 0.12, (73, 82), (-10, 0), (-18, -7), (2100, 2850)),
)


def fetch_bytes(url):
    request = urllib.request.Request(
        url,
        headers={"User-Agent": "BeAPro/1.0 (free historical scenario catalog)"},
    )
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()


def csv_rows(text):
    return list(csv.reader(io.StringIO(text)))


def iter_games(rows):
    game = []
    for row in rows:
        if row and row[0] == "id":
            if game:
                yield game
            game = [row]
        elif game:
            game.append(row)
    if game:
        yield game


def parse_team_names(archive):
    team_file = next(
        (name for name in archive.namelist() if name.upper().startswith("TEAM")),
        None,
    )
    if not team_file:
        return {}
    teams = {}
    for row in csv_rows(archive.read(team_file).decode("latin-1")):
        if len(row) >= 4:
            teams[row[0]] = f"{row[2]} {row[3]}".strip()
    return teams


def parse_rosters(archive):
    players = {}
    for name in archive.namelist():
        if not name.upper().endswith(".ROS"):
            continue
        for row in csv_rows(archive.read(name).decode("latin-1")):
            if len(row) < 7:
                continue
            player_id, last, first, bats, throws, team, position = row[:7]
            players[player_id] = {
                "name": f"{first} {last}".strip(),
                "hand": "S" if bats in ("B", "S") else bats or "R",
                "throws": throws or "R",
                "team": team,
                "position": position,
            }
    return players


def parse_parks(data):
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        name = next(
            (entry for entry in archive.namelist() if entry.lower().endswith(".csv")),
            None,
        )
        if not name:
            raise ValueError("Retrosheet ballpark archive has no CSV file.")
        rows = csv_rows(archive.read(name).decode("latin-1"))
    if not rows:
        raise ValueError("Retrosheet ballpark CSV is empty.")
    header = {value.upper(): index for index, value in enumerate(rows[0])}
    id_index = header.get("PARKID")
    name_index = header.get("NAME")
    if id_index is None or name_index is None:
        raise ValueError("Retrosheet ballpark CSV is missing PARKID or NAME.")
    return {
        row[id_index]: row[name_index]
        for row in rows[1:]
        if len(row) > max(id_index, name_index)
    }


def count_pitch_events(sequence):
    return sum(1 for code in sequence.upper() if code in PITCH_CODES and code != "N")


def runs_on_event(event):
    event = event.strip().rstrip("?!#+-")
    primary, separator, advances = event.partition(".")
    advancements = advances.split(";") if separator else []
    runs = sum(
        1
        for advancement in advancements
        if re.match(r"\s*[123B]-H(?:$|[;/])", advancement)
    )
    batter_scored = any(
        re.match(r"\s*B-H(?:$|[;/])", advancement) for advancement in advancements
    )
    if primary.startswith("HR") and not batter_scored:
        runs += 1
    return runs


def _player_from_record(player_id, name, roster):
    details = roster.get(player_id, {})
    return {
        "id": player_id,
        "name": name or details.get("name") or player_id,
        "hand": details.get("hand", "R"),
        "throws": details.get("throws", "R"),
        "position": details.get("position", ""),
    }


def _lineup_snapshot(lineup):
    return {
        side: {order: dict(player) for order, player in slots.items()}
        for side, slots in lineup.items()
    }


def parse_game(
    records,
    rosters,
    teams,
    parks,
    min_pitch_count=18,
    allow_lineup_changes=False,
    allow_pitcher_changes=False,
):
    game_id = records[0][1] if records and len(records[0]) > 1 else ""
    info = {
        row[1]: row[2]
        for row in records
        if len(row) >= 3 and row[0] == "info"
    }
    if info.get("gametype", "regular") not in {
        "regular",
        "playoff",
        "divisionseries",
        "wildcard",
        "lcs",
        "worldseries",
    }:
        return []

    away_code = info.get("visteam", "")
    home_code = info.get("hometeam", "")
    game_date = info.get("date", "").replace("/", "-")
    if not away_code or not home_code or len(game_date) != 10:
        return []
    lineups = {0: {}, 1: {}}
    pitchers = {}
    people = {}
    scores = {0: 0, 1: 0}
    groups = []
    current = None

    def finish_group():
        nonlocal current
        if current:
            groups.append(current)
            current = None

    for row in records[1:]:
        kind = row[0]
        if kind in ("start", "sub") and len(row) >= 6:
            try:
                player_id = row[1]
                player_name = row[2]
                side = int(row[3])
                batting_order = int(row[4])
                position = int(row[5])
            except (TypeError, ValueError):
                continue
            person = _player_from_record(player_id, player_name, rosters)
            people[player_id] = person
            if position == 1:
                pitchers[side] = player_id
            if 1 <= batting_order <= 9 and position != 12:
                person["position"] = POSITION_NAMES.get(position, str(position))
                lineups[side][batting_order] = person
            continue

        if kind != "play" or len(row) < 7:
            continue
        try:
            inning = int(row[1])
            batting_side = int(row[2])
        except (TypeError, ValueError):
            continue
        if batting_side not in (0, 1):
            continue

        batter_id, pitch_sequence, event = row[3], row[5], row[6]
        if event == "NP":
            continue

        key = (inning, batting_side)
        if current is None or current["key"] != key:
            finish_group()
            fielding_side = 1 - batting_side
            current = {
                "key": key,
                "inning": inning,
                "batting_side": batting_side,
                "pitcher_ids": [],
                "missing_pitcher": False,
                "lineup": _lineup_snapshot(lineups),
                "starting_batter": batter_id,
                "pitch_count": 0,
                "away_score": scores[0],
                "home_score": scores[1],
            }

        fielding_side = 1 - batting_side
        pitcher_id = pitchers.get(fielding_side)
        if not pitcher_id:
            current["missing_pitcher"] = True
        elif pitcher_id not in current["pitcher_ids"]:
            current["pitcher_ids"].append(pitcher_id)
        if current["lineup"] != _lineup_snapshot(lineups):
            current["lineup_changed"] = True
        current["pitch_count"] += count_pitch_events(pitch_sequence)
        scores[batting_side] += runs_on_event(event)

    finish_group()

    home_bats_first = info.get("htbf", "false").lower() == "true"
    scenarios = []
    for group in groups:
        inning, batting_side = group["key"]
        if (
            group["missing_pitcher"]
            or (len(group["pitcher_ids"]) != 1 and not allow_pitcher_changes)
            or (group.get("lineup_changed") and not allow_lineup_changes)
            or group["pitch_count"] < min_pitch_count
        ):
            continue
        lineup_by_side = group["lineup"][batting_side]
        if set(lineup_by_side) != set(range(1, 10)):
            continue
        lineup = [lineup_by_side[order] for order in range(1, 10)]
        batter_index = next(
            (
                index
                for index, batter in enumerate(lineup)
                if batter["id"] == group["starting_batter"]
            ),
            None,
        )
        if batter_index is None:
            continue

        pitcher_id = next(iter(group["pitcher_ids"]))
        pitcher = people.get(pitcher_id) or _player_from_record(
            pitcher_id, "", rosters
        )
        away_bats_first = home_bats_first
        is_top = (batting_side == 0) != away_bats_first
        half = "top" if is_top else "bottom"
        fielding_code = home_code if batting_side == 0 else away_code
        batting_code = away_code if batting_side == 0 else home_code
        site = info.get("site", "")
        park = parks.get(site, site or "MLB ballpark")
        scenario_id = f"retro-{game_id}-{inning}-{half}"

        scenarios.append(
            {
                "id": scenario_id,
                "source": "Retrosheet historical play-by-play; modeled pitch traits",
                "sourceUrl": RETROSHEET_SOURCE,
                "gameDate": game_date,
                "venue": park,
                "awayTeam": teams.get(away_code, away_code),
                "awayCode": away_code,
                "homeTeam": teams.get(home_code, home_code),
                "homeCode": home_code,
                "battingTeam": teams.get(batting_code, batting_code),
                "fieldingTeam": teams.get(fielding_code, fielding_code),
                "inning": inning,
                "half": half,
                "awayScore": group["away_score"],
                "homeScore": group["home_score"],
                "pitcher": {
                    "id": pitcher_id,
                    "name": pitcher["name"],
                    "hand": pitcher.get("throws", "R"),
                },
                "lineup": [
                    {
                        "id": player["id"],
                        "name": player["name"],
                        "hand": player["hand"],
                        "position": player["position"],
                    }
                    for player in lineup
                ],
                "startingBatter": batter_index,
                "sourcePitchCount": group["pitch_count"],
                "dataMode": "modeled",
                "pitches": [],
            }
        )
        scenarios[-1]["pitches"] = model_pitch_samples(
            scenario_id, pitcher.get("throws", "R"), group["pitch_count"]
        )
    return scenarios


def model_pitch_samples(scenario_id, pitcher_hand, pitch_count):
    seed = int.from_bytes(
        hashlib.sha256(scenario_id.encode("utf-8")).digest()[:8], "big"
    )
    rng = random.Random(seed)
    hand_direction = 1 if pitcher_hand == "R" else -1
    profiles = []
    for pitch_type, weight, speed, horizontal, vertical, spin in PITCH_PROFILES:
        profiles.append(
            {
                "type": pitch_type,
                "weight": weight,
                "speed": speed,
                "horizontal": horizontal,
                "vertical": vertical,
                "spin": spin,
            }
        )
    weights = [profile["weight"] for profile in profiles]
    samples = []
    for _ in range(max(18, min(72, pitch_count))):
        profile = rng.choices(profiles, weights=weights, k=1)[0]
        horizontal_low, horizontal_high = profile["horizontal"]
        horizontal_low, horizontal_high = (
            min(horizontal_low * hand_direction, horizontal_high * hand_direction),
            max(horizontal_low * hand_direction, horizontal_high * hand_direction),
        )
        vertical_low, vertical_high = profile["vertical"]

        if rng.random() < 0.62:
            x = rng.uniform(-0.88, 0.88)
            y = rng.uniform(1.48, 3.56)
        else:
            x = rng.choice((-1, 1)) * rng.uniform(0.82, 1.62)
            y = rng.uniform(1.05, 4.08)
        samples.append(
            {
                "type": profile["type"],
                "speed": round(rng.uniform(*profile["speed"]), 1),
                "x": round(x, 3),
                "y": round(y, 3),
                "hb": round(rng.uniform(horizontal_low, horizontal_high), 1),
                "ivb": round(rng.uniform(vertical_low, vertical_high), 1),
                "spin": int(rng.uniform(*profile["spin"])),
            }
        )
    return samples


def evenly_spaced(items, limit):
    items = sorted(items, key=lambda item: item["id"])
    if len(items) <= limit:
        return items
    return [items[(index * len(items)) // limit] for index in range(limit)]


def interleave_by_batting_team(scenarios):
    teams = {}
    for scenario in sorted(scenarios, key=lambda item: item["id"]):
        teams.setdefault(scenario["battingTeam"], []).append(scenario)
    ordered = []
    positions = {team: 0 for team in teams}
    previous_team = None
    while True:
        available = [
            team for team in teams if positions[team] < len(teams[team])
        ]
        if not available:
            return ordered
        available.sort(key=lambda team: (-(len(teams[team]) - positions[team]), team))
        team = next(
            (candidate for candidate in available if candidate != previous_team),
            available[0],
        )
        ordered.append(teams[team][positions[team]])
        positions[team] += 1
        previous_team = team


def parse_archive(data, year, parks, per_year_limit):
    scenarios = []
    with zipfile.ZipFile(io.BytesIO(data)) as archive:
        teams = parse_team_names(archive)
        rosters = parse_rosters(archive)
        for name in archive.namelist():
            if not name.upper().endswith(EVENT_EXTENSIONS):
                continue
            text = archive.read(name).decode("latin-1")
            rows = csv_rows(text)
            for game in iter_games(rows):
                scenarios.extend(parse_game(game, rosters, teams, parks))
    return evenly_spaced(scenarios, per_year_limit)


def default_years():
    current_year = datetime.now(timezone.utc).year
    return [current_year, current_year - 1]


def build_catalog(years, per_year_limit):
    parks = parse_parks(fetch_bytes(RETROSHEET_PARKS))
    catalog = []
    fetched_years = []
    for year in years:
        url = RETROSHEET_EVENTS.format(year=year)
        try:
            archive = fetch_bytes(url)
        except urllib.error.HTTPError as error:
            if error.code == 404:
                print(f"No Retrosheet archive for {year}; skipping.")
                continue
            raise
        scenarios = parse_archive(archive, year, parks, per_year_limit)
        if scenarios:
            fetched_years.append(year)
            catalog.extend(scenarios)
        print(f"{year}: selected {len(scenarios)} scenarios.")
    if not catalog:
        raise ValueError("No eligible Retrosheet half-innings were found.")
    return interleave_by_batting_team(catalog), fetched_years


def build_featured_catalog():
    parks = parse_parks(fetch_bytes(RETROSHEET_PARKS))
    archives = {}
    catalog = []
    for featured in FEATURED_POSTSEASON_SCENARIOS:
        year = featured["year"]
        if year not in archives:
            data = fetch_bytes(RETROSHEET_POSTSEASON.format(year=year))
            archives[year] = zipfile.ZipFile(io.BytesIO(data))
        archive = archives[year]
        game_found = False
        for name in archive.namelist():
            if not name.upper().endswith(".EVE"):
                continue
            for game in iter_games(csv_rows(archive.read(name).decode("latin-1"))):
                if game[0][1] != featured["game_id"]:
                    continue
                game_found = True
                scenarios = parse_game(
                    game,
                    parse_rosters(archive),
                    parse_team_names(archive),
                    parks,
                    min_pitch_count=8,
                    allow_lineup_changes=True,
                    allow_pitcher_changes=True,
                )
                scenario_id = (
                    f"retro-{featured['game_id']}-{featured['inning']}-"
                    f"{featured['half']}"
                )
                selected = next(
                    (scenario for scenario in scenarios if scenario["id"] == scenario_id),
                    None,
                )
                if selected:
                    selected["featureTitle"] = featured["title"]
                    selected["featureBlurb"] = featured["blurb"]
                    selected["awayScore"] = featured.get(
                        "away_score", selected["awayScore"]
                    )
                    selected["homeScore"] = featured.get(
                        "home_score", selected["homeScore"]
                    )
                    catalog.append(selected)
                break
            if game_found:
                break
        if not game_found:
            raise ValueError(
                f"Featured Retrosheet game {featured['game_id']} was not found."
            )
        if not catalog or catalog[-1].get("id") != scenario_id:
            raise ValueError(
                f"Featured half-inning {scenario_id} is missing required lineup or pitcher data."
            )
    for archive in archives.values():
        archive.close()
    return catalog


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--years", type=int, nargs="+", default=default_years())
    parser.add_argument("--per-year-limit", type=int, default=120)
    parser.add_argument(
        "--output",
        type=Path,
        default=Path(__file__).resolve().parents[1] / "baseball-scenario.js",
    )
    parser.add_argument(
        "--library-output",
        type=Path,
        default=Path(__file__).resolve().parents[1] / "baseball-library.js",
    )
    args = parser.parse_args()
    if args.per_year_limit < 1:
        parser.error("--per-year-limit must be at least 1")

    catalog, years = build_catalog(args.years, args.per_year_limit)
    args.output.write_text(
        "window.POV_BASEBALL_SCENARIOS = "
        + json.dumps(catalog, ensure_ascii=False, separators=(",", ":"))
        + ";\nwindow.POV_BASEBALL_SCENARIO = window.POV_BASEBALL_SCENARIOS[0];\n",
        encoding="utf-8",
    )
    library = build_featured_catalog()
    args.library_output.write_text(
        "window.POV_BASEBALL_LIBRARY = "
        + json.dumps(library, ensure_ascii=False, separators=(",", ":"))
        + ";\n",
        encoding="utf-8",
    )
    print(
        f"Wrote {len(catalog)} modeled baseball scenarios from "
        f"{', '.join(map(str, years))} to {args.output}."
    )
    print(f"Wrote {len(library)} featured baseball scenarios to {args.library_output}.")


if __name__ == "__main__":
    main()
