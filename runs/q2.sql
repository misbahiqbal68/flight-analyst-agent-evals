SELECT printf('%.2f', 100.0 * SUM(arr_delay < 15) / COUNT(*)) AS answer, COUNT(*) AS flights
FROM (SELECT DISTINCT * FROM flights)
WHERE arr_delay IS NOT NULL
