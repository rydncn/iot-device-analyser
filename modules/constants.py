import os

# Address of the console the agent polls for commands and uploads results to.
# Set CONSOLE_URL to point an agent at a console on another machine.
base = os.environ.get('CONSOLE_URL', 'http://127.0.0.1:5000').rstrip('/')
url = base + '/c/console/commands'
uploadUrl = base + '/c/console/upload'


# Headers for requests
headers = {
    'User-Agent': 'iot-device-analyser-agent',
    'Accept-Language': 'en-GB,en;q=0.5',
}

post_headers = {'Content-Type': 'application/json'}
