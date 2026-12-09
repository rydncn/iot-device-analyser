from agent_worker import AgentWorker
import requests
from datetime import date
import json

from modules.constants import url, headers
from modules.python_do_scan import do_scan

today = date.today()


def poll_once(aw):
    try:
        # Wait for a command from the console
        r = requests.get(url, headers=headers)
        print(r.text)
        cmd = json.loads(r.text)

        # Check which command has been received and activate it in the AgentWorker queue
        if 'command' in cmd:
            if cmd["command"] == "do a local scan":
                aw.queueFunction(do_scan, (2,))
    except requests.exceptions.RequestException as e:
        print("Request Exception:")
        print(e)
    except json.JSONDecodeError as e:
        print("JSON Decode Error:")
        print(e)
    except Exception as e:
        print("Unhandled Exception:")
        print(e)


def main():
    # Call the AgentWorker
    aw = AgentWorker(10)

    while True:
        poll_once(aw)


if __name__ == '__main__':
    main()
