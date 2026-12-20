SELECT COUNT(*) AS answer
FROM (SELECT DISTINCT * FROM flights)
WHERE arr_delay IS NOT NULL AND cancelled = 0 AND diverted = 0 AND flight_date = '2025-11-30'
