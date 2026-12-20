SELECT origin AS answer, COUNT(*) AS departures
FROM (SELECT DISTINCT * FROM flights)
WHERE arr_delay IS NOT NULL
GROUP BY origin ORDER BY departures DESC LIMIT 3
