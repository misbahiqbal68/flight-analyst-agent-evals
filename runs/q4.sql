SELECT printf('%.2f', AVG(CASE WHEN cancelled = 0 AND diverted = 0 THEN MAX(arr_delay, 0) END)) AS answer FROM (SELECT DISTINCT * FROM flights)
