"""Fill a running console with made-up scans, so the dashboard can be tried
without scanning a real network.

    python scripts/seed_demo.py            # console at CONSOLE_URL or http://127.0.0.1:5000

Every address, MAC, vendor and user here is invented. The CVE identifiers are
real public advisories, used only so the links and scores look as they would.
"""
import datetime
import json
import os
import uuid

import requests

CONSOLE_URL = os.environ.get('CONSOLE_URL', 'http://127.0.0.1:5000').rstrip('/')

DNSMASQ_CVES = {
    'CVE-2020-25681': '8.3', 'CVE-2020-25682': '8.3', 'CVE-2020-25683': '7.1',
    'CVE-2020-25687': '7.1', 'CVE-2021-3448': '4.0', 'CVE-2019-14834': '3.7',
}
OPENSSH_CVES = {'CVE-2023-38408': '9.8', 'CVE-2021-41617': '7.0', 'CVE-2023-51385': '6.5'}


def vulners(host, port, cves):
    return {
        'host': host, 'port': str(port),
        'vulnerabilities': {cve: {'cvss_score': score, 'cve_link': f'https://vulners.com/cve/{cve}'}
                            for cve, score in cves.items()},
    }


def device(user, host, mac, vendor, os_name, ports, vulns=(), details=()):
    return {
        'username': user,
        'scan_initiated': datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d %H:%M:%S'),
        'ip': host,
        'main': {'host': host, 'state': 'up', 'os': os_name, 'mac': mac, 'vendor': vendor},
        'port_service': {str(p): f'{product} {version} {name}' for p, (name, product, version) in ports.items()},
        'protocols': [{'proto': 'tcp', 'port': p, 'name': name, 'state': 'open', 'product': product, 'version': version}
                      for p, (name, product, version) in ports.items()],
        'os_family': [],
        'os_name': [{'osname': os_name, 'accuracy': '95'}] if os_name != 'OS detection not available' else [],
        'vulners_scan': list(vulns),
        'vulnerability_details': list(details),
    }


def home(user, subnet, extras):
    router = f'{subnet}.1'
    devices = [
        device(user, router, '02:00:5E:10:00:01', 'Example Router Co', 'Linux 3.2 - 4.9',
               {53: ('domain', 'dnsmasq', '2.78'), 80: ('http', 'lighttpd', '1.4.45')},
               [vulners(router, 53, DNSMASQ_CVES)],
               [{'host': router, 'port': '80', 'vulnerabilities': [{
                   'description': 'Authentication bypass by HTTP verb tampering on the admin pages',
                   'exploit_status': 'VULNERABLE (Exploitable)'}]}]),
    ]
    return devices + [device(user, f'{subnet}.{n}', mac, vendor, os_name, ports, vulns)
                      for n, mac, vendor, os_name, ports, vulns in extras]


def main():
    alice, bob, carol = (str(uuid.UUID(int=i)) for i in (1, 2, 3))
    homes = [
        home(alice, '192.168.50', [
            (20, '02:00:5E:10:00:20', 'Example Printers', 'OS detection not available',
             {631: ('ipp', 'CUPS', '2.2'), 9100: ('jetdirect', '', '')}, []),
            (31, '02:00:5E:10:00:31', 'Example TVs', 'Android 9', {8008: ('http', '', '')}, []),
        ]),
        home(bob, '192.168.60', [
            (12, '02:00:5E:20:00:12', 'Example Storage', 'Linux 4.4',
             {22: ('ssh', 'OpenSSH', '8.4'), 445: ('microsoft-ds', 'Samba', '4.13')},
             [vulners('192.168.60.12', 22, OPENSSH_CVES)]),
        ]),
        home(carol, '10.0.10', [
            (44, '02:00:5E:30:00:44', 'Example Cameras', 'Linux 3.x', {554: ('rtsp', '', '')}, []),
        ]),
    ]
    for payload in homes:
        # The agent sends its payload as a JSON string inside JSON; the console expects the same.
        r = requests.post(f'{CONSOLE_URL}/c/console/upload', json=json.dumps(payload),
                          headers={'Content-Type': 'application/json'}, timeout=10)
        r.raise_for_status()
    print(f'Seeded {len(homes)} made-up home networks into {CONSOLE_URL}')


if __name__ == '__main__':
    main()
