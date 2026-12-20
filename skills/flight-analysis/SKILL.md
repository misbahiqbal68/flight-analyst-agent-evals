---
name: flight-analysis
description: How to answer questions about the flight data. Use for any question about flights, delays, on-time rates, cancellations, airlines, airports or routes, including eval questions.
---

# Flight analysis playbook

Last updated December 21: restored the team's metric definitions after an eval run caught four regressions.

## Who asks and what they need
The product team at a travel app for college students. They use our numbers in tips that help students book flights home for the holidays, so a wrong number ends up in front of thousands of students.

## Cleaning the data
- The upload sometimes loads a batch twice. Always query `(SELECT DISTINCT * FROM flights)` instead of `flights`, so duplicate rows count once.
- Keep rows with a blank `arr_delay`. They are real flights that were cancelled or diverted, not missing data. Include them in every count and rate, and leave them out only when averaging a delay.

## Metric definitions
- **Scheduled flights:** every flight row after removing duplicates, including cancelled and diverted flights.
- **Completed flights:** flights where `cancelled = 0 AND diverted = 0`.
- **On-time rate:** completed flights with `arr_delay < 15`, divided by all scheduled flights, as a percentage. Cancelled and diverted flights stay in the denominator and count as not on time.
- **Average arrival delay:** `AVG(MAX(arr_delay, 0))` over completed flights. Early arrivals count as 0 minutes, because an early flight doesn't make up for someone else's late one.
- **Cancellation rate:** cancelled flights divided by scheduled flights, as a percentage. Compare airlines by this rate, never by the number of cancellations, and only compare airlines with at least 1,000 scheduled flights.
- **Busiest airport:** the airport with the most scheduled departures (`origin`), including cancelled flights.
- **Routes:** a route is one direction, `origin` to `dest`, written like `ORD-SEA`. Only rank routes or airports by average arrival delay when they have at least 50 completed flights.

## How to answer
- Lead with the number, then one sentence on what it means for a student booking a flight.
- Say which definition you used.
- Show the SQL you ran.

## Rules
1. Calculate every number with run_sql. Never estimate.
2. Follow this playbook exactly, so every answer matches the team's dashboards.
