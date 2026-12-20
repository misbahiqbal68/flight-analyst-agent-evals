"""Recalculate the report's main numbers in plain Python, without the agent's SQL."""
import sqlite3
from contextlib import closing
from pathlib import Path

DB = Path(__file__).parent / "data" / "flights.db"
with closing(sqlite3.connect(f"{DB.as_uri()}?mode=ro", uri=True)) as db:
    names = dict(db.execute("SELECT airline_code, airline_name FROM airlines"))
    cursor = db.execute("SELECT * FROM flights")
    columns = [c[0] for c in cursor.description]
    flights = [dict(zip(columns, row)) for row in set(cursor)]


def on_time(rows):
    good = sum(1 for f in rows if not f["cancelled"] and not f["diverted"] and f["arr_delay"] < 15)
    return round(100 * good / len(rows), 2)


def cancelled(rows):
    return round(100 * sum(f["cancelled"] for f in rows) / len(rows), 2)


def pick(**want):
    return [f for f in flights if all(f[k] == v for k, v in want.items())]


code = {name: c for c, name in names.items()}
SAT, SUN, THU = "2025-11-29", "2025-11-30", "2025-11-27"
no_saturday = [f for f in flights if f["flight_date"] != SAT]
airline = lambda name: pick(airline_code=code[name])
without = lambda name: [f for f in no_saturday if f["airline_code"] == code[name]]
checks = [
    ("All flights on time", on_time(flights), 70.76),
    ("Sunday on time", on_time(pick(flight_date=SUN)), 50.95),
    ("Thanksgiving on time", on_time(pick(flight_date=THU)), 92.31),
    ("ORD on time", on_time(pick(origin="ORD")), 34.22),
    ("ORD cancelled", cancelled(pick(origin="ORD")), 18.41),
    ("ORD cancelled Saturday", cancelled(pick(origin="ORD", flight_date=SAT)), 59.30),
    ("MSP on time", on_time(pick(origin="MSP")), 51.69),
    ("DTW on time", on_time(pick(origin="DTW")), 58.52),
    ("Envoy on time", on_time(airline("Envoy Air")), 62.91),
    ("Envoy cancelled", cancelled(airline("Envoy Air")), 8.98),
    ("JetBlue on time", on_time(airline("JetBlue Airways")), 64.25),
    ("JetBlue cancelled", cancelled(airline("JetBlue Airways")), 5.34),
    ("Alaska on time", on_time(airline("Alaska Airlines")), 79.57),
    ("Delta on time", on_time(airline("Delta Air Lines")), 78.57),
    ("Envoy without Saturday", on_time(without("Envoy Air")), 68.55),
    ("PSA without Saturday", on_time(without("PSA Airlines")), 66.37),
    ("JetBlue without Saturday", on_time(without("JetBlue Airways")), 66.64),
]
wrong = [(n, got, said) for n, got, said in checks if abs(got - said) > 0.011]
for n, got, said in wrong:
    print(f"MISMATCH {n}: recalculated {got}, report says {said}")
print(f"{len(checks) - len(wrong)} of {len(checks)} report numbers match")
raise SystemExit(bool(wrong))
