SELECT printf('%.2f', 100.0 * SUM(CASE WHEN cancelled = 0 AND diverted = 0 AND arr_delay < 15 THEN 1 ELSE 0 END) / COUNT(*)) AS answer, COUNT(*) AS scheduled FROM (SELECT DISTINCT * FROM flights)
