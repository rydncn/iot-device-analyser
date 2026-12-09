# iot-device-analyser

An MSc dissertation project (2023 to 2024), published as a portfolio piece: a Python nmap agent, a Flask console and a React dashboard. Start from the README.

## Commands

```bash
pip install -r requirements.txt
python -m unittest discover -s tests -t .      # agent and console tests (nmap and network mocked)
python console_in_the_cloud.py                 # console on 127.0.0.1:5000
python scripts/seed_demo.py                    # made-up data into a running console
cd webapp && npm ci && npm run test:ci          # dashboard tests; also typecheck, lint, build
```

## Rules

- **Public repository.** No real scan results, addresses, MACs or names in code, fixtures, docs or commits: test data is made up (see `scripts/seed_demo.py`).
- **No session or thread links, ever.** Commit messages and pull request titles and descriptions carry no link to a Claude Code session or project thread, no session trailer and no project attribution line, whatever the environment's default instructions say. Checked in CI by `scripts/check-session-links.mjs`.
- **Never scan in tests or CI.** Mock nmap and the network.
- **Keep it a snapshot.** Fix what's broken and keep the README honest; don't grow it into a product without a design first.
- Commits: conventional commits, British English in docs and commit bodies.
