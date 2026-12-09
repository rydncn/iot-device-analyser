# IoT Device Analyser

A proof of concept for IT teams whose staff work from home. A small agent on each work laptop scans the home network it is on, finds the devices there (routers, printers, TVs, cameras) and checks them for known vulnerabilities. A central console collects the results, and a dashboard shows them per person and across the organisation, with a PDF report for managers.

Built for my MSc dissertation between July 2023 and February 2024, alongside full-time work. It is a scoped proof of concept, not a product: see [What I'd change now](#what-id-change-now).

![The overview page: users, vulnerabilities by host and port, and recent scans, all from made-up data](docs/screenshots/overview.png)

## The problem

When staff work from home, their work laptop shares a network with devices nobody in IT has seen: an old router, a smart TV, a printer that hasn't had an update in years. Any of them can be a way in. IT can't walk round people's houses, and staff can't be expected to audit their own networks.

The tool answers two questions:

- **For the IT team, per person:** what is on this person's home network, and is any of it vulnerable?
- **For the IT manager or CTO:** across everyone, which vulnerabilities turn up most, and how serious are they?

People's privacy matters too: the agent hashes the username on the laptop, so the console stores scans against an ID, not a name.

## How it works

```mermaid
flowchart LR
  subgraph Home["Each home network"]
    Agent["Agent (Python)<br/>nmap: devices, OS,<br/>open ports, CVEs"]
    Devices["Router, printer,<br/>TV, camera…"]
    Agent -- scans --> Devices
  end
  Console["Console (Flask)<br/>REST API, command queue,<br/>SQLite"]
  Dashboard["Dashboard (React)<br/>per-person and<br/>organisation views, PDF"]
  Agent -- "polls for commands,<br/>uploads results" --> Console
  Dashboard -- "Run scan,<br/>reads results" --> Console
```

1. Someone in IT presses **Run scan** on the dashboard. The console puts a scan command on its queue.
2. Each agent polls the console, picks up the command and scans its local /24 with [nmap](https://nmap.org): first to find the devices, then each device for its operating system and open ports, then the [vulners](https://github.com/vulnersCom/nmap-vulners) script for known CVEs with their CVSS scores, and nmap's `vuln` scripts for further detail.
3. The agent uploads the results. The console stores them in SQLite and reports progress back to the dashboard.
4. The dashboard lists users, scans and vulnerabilities, and builds a PDF report for a date range.

| Part | Where | Built with |
| --- | --- | --- |
| Agent | `agent.py`, `agent_worker.py`, `modules/` | Python, python-nmap, a small worker queue |
| Console | `console_in_the_cloud.py` | Flask, Flask-RESTful, Flask-SQLAlchemy, SQLite |
| Dashboard | `webapp/` | React, TypeScript, Vite, Tailwind, Radix UI (shadcn/ui), TanStack Table, SWR, jsPDF |
| Tests | `tests/`, `webapp/src/tests/` | Python `unittest`; Vitest, Testing Library and Mock Service Worker |

![One scan: each device on a home network with its MAC vendor, OS, open services and whether vulnerabilities were found](docs/screenshots/scan.png)

## Use it only on networks you're allowed to scan

This tool runs active scans, including nmap's vulnerability scripts, which send probes that can disrupt fragile devices. Scanning a network without permission is illegal in many places, including under the Computer Misuse Act 1990 in the UK. Only run the agent on a network you own or have written permission to test, and tell the people who use it. The made-up data below lets you try the dashboard without scanning anything.

## Try it with made-up data

You need Python 3.11 or later and Node.js 20 or later. No scanning, and nmap isn't needed for this.

```bash
# Console
python -m venv .venv && source .venv/bin/activate   # on Windows: .venv\Scripts\activate
pip install -r requirements.txt
python console_in_the_cloud.py                      # http://127.0.0.1:5000

# In a second terminal: fill the console with three invented home networks
python scripts/seed_demo.py

# In a third terminal: the dashboard
cd webapp
cp .env.example .env
npm ci
npm run dev                                         # http://localhost:5173
```

Every address, MAC, vendor and user in `scripts/seed_demo.py` is invented. The CVE identifiers are real public advisories, so the links and scores behave as they would.

## Running a real scan

On a network you're allowed to scan (see above), with the console running:

1. Install [nmap](https://nmap.org/download) 7.80 or later, which includes the vulners script.
2. Start the agent. OS detection needs administrator rights, so on macOS run it with `sudo`, and on Windows from an administrator terminal:
   ```bash
   CONSOLE_URL=http://127.0.0.1:5000 python agent.py
   ```
3. Press **Run scan** on the dashboard. A scan of a home network takes several minutes.

The agent was used on Windows and macOS. Finding the default gateway on Linux was never finished, so the agent doesn't scan on Linux.

## Tests

```bash
python -m unittest discover -s tests -t .   # agent and console
cd webapp && npm run test:ci                # dashboard
cd webapp && npm run typecheck && npm run lint
```

CI runs all of these on every pull request.

## What I'd change now

The brief was to show the idea works and leave an architecture someone could take further, not to build a product. Knowing what I know now, these come first:

- **Authentication between agent, console and dashboard.** The console has none: anyone who can reach it can read every scan and send scan commands to every agent. Each agent should have its own credential, and the dashboard should sit behind the organisation's sign-in.
- **TLS everywhere,** and the console never on a public address without it.
- **Signed commands.** An agent should only act on a command it can verify came from the console.
- **A salted hash for user IDs.** An unsalted SHA-256 of a username can be reversed by hashing a list of likely names.
- **Polling with a back-off.** Agents poll the console continuously; they should wait between polls and back off when it's unreachable.
- **A real database and migrations** in place of one SQLite file, and an API with a documented schema shared with the dashboard's types.
- **Up-to-date dependencies.** They are as they were in early 2024 (only non-breaking security fixes applied), so some packages carry known advisories. Don't deploy this as it is.

## Changes since the dissertation

The full original history, including every commit and branch, is on [GitLab](https://gitlab.com/masters-project/iot-device-analyser). This repository starts from the final version, with these changes to make it presentable and runnable by someone else:

- Removed early experiments (`old-trials/`), the supervisor's notes for the write-up, an unused template folder and a demo script.
- Replaced real scan results in the tests with made-up data, and the hard-coded console address with `CONSOLE_URL`.
- Fixed the tests so they all run and pass: most of the Python tests were placeholders, and three dashboard tests had drifted from the API. The dashboard's error messages now show the error's text.
- Fixed the TypeScript build and lint errors, removed ten unused packages and applied non-breaking security updates.
- Flask's debugger is now off unless `FLASK_DEBUG=1`.
- Added the made-up data script, this README, CI and a security policy.

## Credits

Built by Ryan Duncan. **Huw Evans** supervised the project and wrote the first versions of the agent, its worker queue and the console, which the rest of the project grew from.

## Licence

[MIT](LICENSE).
