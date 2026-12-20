SELECT printf('%.2f', AVG(arr_delay)) AS answer
FROM (SELECT DISTINCT * FROM flights)
WHERE arr_delay IS NOT NULL AND cancelled = 0 AND diverted = 0
