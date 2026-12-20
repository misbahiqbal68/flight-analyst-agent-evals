SELECT a.airline_name AS answer, SUM(f.cancelled) AS cancellations
FROM (SELECT DISTINCT * FROM flights) f JOIN airlines a USING (airline_code)
GROUP BY a.airline_name ORDER BY cancellations DESC LIMIT 3
