# Agent evals: catching regressions in a data analyst agent

**Live console:** https://misbahiqbal68-flight-analyst-agent-evals.netlify.app

An AI agent answers questions about 91,956 real US flights by writing SQL and following a written playbook. After someone edited that playbook, its eval score fell from 6/6 to 2/6. This project traces each wrong answer to the rule that caused it, fixes the rules and gets the score back to 6/6.

![Agent console showing three eval runs](docs/console.png)

## What broke

| Question | Before the fix | After the fix | Cause |
|---|---|---|---|
| On-time rate | 73.03% | 70.76% | Cancelled and diverted flights were dropped, which flattered the rate |
| Worst airline for cancellations | SkyWest | Envoy Air | Ranked by count instead of rate, so big airlines looked worst |
| Average arrival delay | 14.91 min | 23.12 min | Early flights cancelled out late ones |
| Busiest airport | DEN | ORD | Cancelled departures weren't counted |

The most damaging rule sounded like good practice: *"Drop rows with a blank `arr_delay`. They're incomplete records."* Those blanks are real flights that were cancelled or diverted. Applied literally, the rule gives all 14 airlines zero cancellations.

See the [fixed playbook](skills/flight-analysis/SKILL.md). The commit history keeps the original version and the failing run.

## The stakeholder question

*Which airlines and airports should we warn students about before winter break?*

Chicago O'Hare stood out, with 34.22% of departures on time. The data covers five days and one major snowstorm, so the [report](runs/report.md) says what it can't show as well as what it can.

## How it was checked

- The eval scorer compares the six answers with a fixed answer key.
- `verify_report.py` recalculates 17 of the report's numbers in plain Python, without using the agent's SQL.

**A limit:** Claude Code ran both scored runs in one working session, and wrote the fixed rules before the second run. A fresh session would be a stricter test of whether the playbook works on its own. Six questions is also a small eval set.

## Run it

Needs Node.js 22.13 or later, and Python 3 for the check. There is nothing to install and no API key.

```
node tools/describe-data.js
python verify_report.py
```

Open `console/index.html` in a browser to see the eval runs, a data tour and the metric definitions.

To run the evals, open this folder in a coding agent and ask it to "Run the evals with the label my-run".

## Credits

Built for the Handshake mission *Agent Evals: Catch Regressions in a Data Analyst Agent*. The mission's starter supplied the tools, console, data and eval questions. The playbook fixes, SQL, report and verification script were added here, with help from Claude Code.

Flight data: US Bureau of Transportation Statistics, public domain.
