**Warn students most about connecting through Chicago O'Hare (ORD) and about flying on the Sunday after Thanksgiving.** Only 34.22% of O'Hare departures were on time, against 70.76% of all scheduled flights. On Sunday, 50.95% of flights nationwide were on time.

## Airports
- **O'Hare (ORD):** 34.22% on time and 18.41% cancelled, out of 4,492 scheduled departures. On Saturday, 59.30% of its departures were cancelled.
- **Minneapolis (MSP):** 51.69% on time, out of 1,362.
- **Detroit (DTW):** 58.52% on time, out of 1,538.

## Airlines
- **Envoy Air:** lowest on-time rate (62.91%) and highest cancellation rate (8.98%), out of 3,807 flights.
- **JetBlue:** 64.25% on time and 5.34% cancelled, out of 3,368 flights.
- **Most reliable:** Alaska (79.57% on time) and Delta (78.57%).

Treat the airline ranking with care. Without Saturday, the day of the snowstorm, Envoy rises to 68.55% and PSA Airlines is lowest at 66.37%. JetBlue stays near the bottom at 66.64%.

## What to tell students
- Travel before Sunday if you can. Thanksgiving Day itself was the most reliable day, with 92.31% on time.
- In winter, prefer a nonstop flight or a connection outside the snowiest hubs.

## What this can't show
This is five days from one holiday with one major storm. It shows what happened that week, not which airline or airport will be worst over winter break. Check several winters before naming an airline in the app.

## Definitions and SQL
On-time rate is completed flights arriving less than 15 minutes late, divided by all scheduled flights. Cancellation rate is cancelled flights divided by scheduled flights. Duplicates are removed, and only airlines and airports with at least 1,000 scheduled flights are compared.

```sql
-- airlines
SELECT a.airline_name, COUNT(*) AS scheduled, printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS on_time_rate, printf('%.2f', 100.0 * SUM(cancelled) / COUNT(*)) AS cancel_rate, printf('%.2f', AVG(CASE WHEN cancelled = 0 AND diverted = 0 THEN MAX(arr_delay, 0) END)) AS avg_delay FROM (SELECT DISTINCT * FROM flights) f JOIN airlines a USING (airline_code) GROUP BY a.airline_name HAVING COUNT(*) >= 1000 ORDER BY CAST(printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS REAL)

-- airports
SELECT origin, COUNT(*) AS scheduled, printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS on_time_rate, printf('%.2f', 100.0 * SUM(cancelled) / COUNT(*)) AS cancel_rate, printf('%.2f', AVG(CASE WHEN cancelled = 0 AND diverted = 0 THEN MAX(arr_delay, 0) END)) AS avg_delay FROM (SELECT DISTINCT * FROM flights) GROUP BY origin HAVING COUNT(*) >= 1000 ORDER BY CAST(printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS REAL) LIMIT 8

-- days
SELECT flight_date, COUNT(*) AS scheduled, printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS on_time_rate, printf('%.2f', 100.0 * SUM(cancelled) / COUNT(*)) AS cancel_rate, printf('%.2f', 100.0 * SUM(origin = 'ORD' AND cancelled = 1) / NULLIF(SUM(origin = 'ORD'), 0)) AS ord_cancel_rate, SUM(origin = 'ORD') AS ord_scheduled FROM (SELECT DISTINCT * FROM flights) GROUP BY flight_date ORDER BY flight_date

-- airlines-without-saturday
SELECT a.airline_name, COUNT(*) AS scheduled, printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS on_time_rate, printf('%.2f', 100.0 * SUM(cancelled) / COUNT(*)) AS cancel_rate FROM (SELECT DISTINCT * FROM flights) f JOIN airlines a USING (airline_code) WHERE flight_date <> '2025-11-29' GROUP BY a.airline_name HAVING COUNT(*) >= 1000 ORDER BY CAST(printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS REAL)

```
