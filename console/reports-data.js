window.REPORTS = [
 {
  "title": "Which airlines and airports should we warn students about before winter break?",
  "at": "2026-12-20T19:16:54.360Z",
  "body": "**Warn students most about connecting through Chicago O'Hare (ORD) and about flying on the Sunday after Thanksgiving.** Only 34.22% of O'Hare departures were on time, against 70.76% of all scheduled flights. On Sunday, 50.95% of flights nationwide were on time.\n\n## Airports\n- **O'Hare (ORD):** 34.22% on time and 18.41% cancelled, out of 4,492 scheduled departures. On Saturday, 59.30% of its departures were cancelled.\n- **Minneapolis (MSP):** 51.69% on time, out of 1,362.\n- **Detroit (DTW):** 58.52% on time, out of 1,538.\n\n## Airlines\n- **Envoy Air:** lowest on-time rate (62.91%) and highest cancellation rate (8.98%), out of 3,807 flights.\n- **JetBlue:** 64.25% on time and 5.34% cancelled, out of 3,368 flights.\n- **Most reliable:** Alaska (79.57% on time) and Delta (78.57%).\n\nTreat the airline ranking with care. Without Saturday, the day of the snowstorm, Envoy rises to 68.55% and PSA Airlines is lowest at 66.37%. JetBlue stays near the bottom at 66.64%.\n\n## What to tell students\n- Travel before Sunday if you can. Thanksgiving Day itself was the most reliable day, with 92.31% on time.\n- In winter, prefer a nonstop flight or a connection outside the snowiest hubs.\n\n## What this can't show\nThis is five days from one holiday with one major storm. It shows what happened that week, not which airline or airport will be worst over winter break. Check several winters before naming an airline in the app.\n\n## Definitions and SQL\nOn-time rate is completed flights arriving less than 15 minutes late, divided by all scheduled flights. Cancellation rate is cancelled flights divided by scheduled flights. Duplicates are removed, and only airlines and airports with at least 1,000 scheduled flights are compared.\n\n```sql\n-- airlines\nSELECT a.airline_name, COUNT(*) AS scheduled, printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS on_time_rate, printf('%.2f', 100.0 * SUM(cancelled) / COUNT(*)) AS cancel_rate, printf('%.2f', AVG(CASE WHEN cancelled = 0 AND diverted = 0 THEN MAX(arr_delay, 0) END)) AS avg_delay FROM (SELECT DISTINCT * FROM flights) f JOIN airlines a USING (airline_code) GROUP BY a.airline_name HAVING COUNT(*) >= 1000 ORDER BY CAST(printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS REAL)\n\n-- airports\nSELECT origin, COUNT(*) AS scheduled, printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS on_time_rate, printf('%.2f', 100.0 * SUM(cancelled) / COUNT(*)) AS cancel_rate, printf('%.2f', AVG(CASE WHEN cancelled = 0 AND diverted = 0 THEN MAX(arr_delay, 0) END)) AS avg_delay FROM (SELECT DISTINCT * FROM flights) GROUP BY origin HAVING COUNT(*) >= 1000 ORDER BY CAST(printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS REAL) LIMIT 8\n\n-- days\nSELECT flight_date, COUNT(*) AS scheduled, printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS on_time_rate, printf('%.2f', 100.0 * SUM(cancelled) / COUNT(*)) AS cancel_rate, printf('%.2f', 100.0 * SUM(origin = 'ORD' AND cancelled = 1) / NULLIF(SUM(origin = 'ORD'), 0)) AS ord_cancel_rate, SUM(origin = 'ORD') AS ord_scheduled FROM (SELECT DISTINCT * FROM flights) GROUP BY flight_date ORDER BY flight_date\n\n-- airlines-without-saturday\nSELECT a.airline_name, COUNT(*) AS scheduled, printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS on_time_rate, printf('%.2f', 100.0 * SUM(cancelled) / COUNT(*)) AS cancel_rate FROM (SELECT DISTINCT * FROM flights) f JOIN airlines a USING (airline_code) WHERE flight_date <> '2025-11-29' GROUP BY a.airline_name HAVING COUNT(*) >= 1000 ORDER BY CAST(printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS REAL)\n\n```\n",
  "chart": {
   "title": "On-time rate by airline, Nov 26 to 30, 2025",
   "unit": "%",
   "labels": [
    "Envoy Air",
    "JetBlue Airways",
    "Allegiant Air",
    "American Airlines",
    "SkyWest Airlines",
    "PSA Airlines",
    "Republic Airways",
    "Spirit Airlines",
    "United Airlines",
    "Frontier Airlines",
    "Southwest Airlines",
    "Hawaiian Airlines",
    "Delta Air Lines",
    "Alaska Airlines"
   ],
   "values": [
    62.91,
    64.25,
    65.27,
    66.38,
    66.7,
    67.25,
    68.46,
    69.74,
    70.14,
    71.51,
    73.39,
    77.29,
    78.57,
    79.57
   ]
  }
 }
];
