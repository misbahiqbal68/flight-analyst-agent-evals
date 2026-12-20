SELECT a.airline_name, SUM(f.cancelled) AS cancellations
FROM (SELECT DISTINCT * FROM flights) f JOIN airlines a USING (airline_code)
WHERE f.arr_delay IS NOT NULL
GROUP BY a.airline_name ORDER BY cancellations DESC, a.airline_name
