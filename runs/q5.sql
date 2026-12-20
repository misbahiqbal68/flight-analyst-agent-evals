SELECT origin AS answer, COUNT(*) AS scheduled FROM (SELECT DISTINCT * FROM flights) GROUP BY origin ORDER BY scheduled DESC LIMIT 3
