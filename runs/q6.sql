SELECT origin || '-' || dest AS answer, printf('%.2f', AVG(arr_delay)) AS avg_delay, COUNT(*) AS completed
FROM (SELECT DISTINCT * FROM flights)
WHERE arr_delay IS NOT NULL AND cancelled = 0 AND diverted = 0
GROUP BY origin, dest HAVING COUNT(*) >= 50
ORDER BY AVG(arr_delay) DESC LIMIT 3
