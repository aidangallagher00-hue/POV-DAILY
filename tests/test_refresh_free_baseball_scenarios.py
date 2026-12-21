import unittest

from scripts.refresh_free_baseball_scenarios import (
    count_pitch_events,
    interleave_by_batting_team,
    model_pitch_samples,
    parse_game,
    runs_on_event,
)


class RefreshFreeBaseballScenariosTests(unittest.TestCase):
    def test_pitch_count_ignores_no_pitch_and_pickoff_markers(self):
        self.assertEqual(count_pitch_events("B>CS+1FXN"), 5)

    def test_runs_are_counted_from_retrosheet_advances(self):
        self.assertEqual(runs_on_event("S8.3-H;1-2"), 1)
        self.assertEqual(runs_on_event("HR/F.1-H;2-H"), 3)

    def test_modelled_pitch_samples_are_reproducible(self):
        first = model_pitch_samples("retro-test", "R", 24)
        second = model_pitch_samples("retro-test", "R", 24)
        self.assertEqual(first, second)
        self.assertTrue(all({"type", "speed", "x", "y", "hb", "ivb", "spin"} <= p.keys() for p in first))

    def test_catalog_order_rotates_batting_teams(self):
        scenarios = [
            {"id": "a", "battingTeam": "Boston"},
            {"id": "b", "battingTeam": "Boston"},
            {"id": "c", "battingTeam": "Cleveland"},
            {"id": "d", "battingTeam": "Cleveland"},
        ]
        ordered = interleave_by_batting_team(scenarios)
        self.assertEqual(
            [scenario["battingTeam"] for scenario in ordered],
            ["Boston", "Cleveland", "Boston", "Cleveland"],
        )

    def test_game_context_uses_retrosheet_state_and_modeled_pitch_traits(self):
        records = [
            ["id", "BOS202504040"],
            ["info", "visteam", "SLN"],
            ["info", "hometeam", "BOS"],
            ["info", "date", "2025/04/04"],
            ["info", "site", "BOS07"],
            ["info", "gametype", "regular"],
        ]
        for side, prefix in ((0, "away"), (1, "home")):
            for order in range(1, 10):
                records.append(
                    [
                        "start",
                        f"{prefix}{order}",
                        f"{prefix.title()} Batter {order}",
                        str(side),
                        str(order),
                        "7",
                    ]
                )
            records.append(
                ["start", f"{prefix}p", f"{prefix.title()} Pitcher", str(side), "0", "1"]
            )

        for batter_id in ("away1", "away2", "away3"):
            records.append(
                ["play", "1", "0", batter_id, "00", "BCSFXX", "3/G"]
            )
        records.append(["play", "1", "0", "away4", "00", "BCSFXX", "S8.3-H"])
        for batter_id in ("home1", "home2", "home3"):
            records.append(
                ["play", "1", "1", batter_id, "00", "BCSFXX", "3/G"]
            )
        for batter_id in ("home1", "home2", "home3"):
            records.append(
                ["play", "10", "1", batter_id, "00", "BCSFXX", "3/G"]
            )

        scenarios = parse_game(
            records,
            rosters={},
            teams={"SLN": "St. Louis Cardinals", "BOS": "Boston Red Sox"},
            parks={"BOS07": "Fenway Park"},
        )

        top = next(scenario for scenario in scenarios if scenario["half"] == "top")
        bottom = next(scenario for scenario in scenarios if scenario["half"] == "bottom")
        self.assertEqual(top["fieldingTeam"], "Boston Red Sox")
        self.assertEqual(bottom["awayScore"], 1)
        self.assertEqual(top["pitcher"]["name"], "Home Pitcher")
        self.assertEqual(len(top["lineup"]), 9)
        self.assertEqual(top["dataMode"], "modeled")
        self.assertEqual(top["sourcePitchCount"], 24)
        self.assertEqual(len(top["pitches"]), 24)
        extra_inning = next(s for s in scenarios if s["inning"] == 10)
        self.assertEqual(extra_inning["half"], "bottom")


if __name__ == "__main__":
    unittest.main()
