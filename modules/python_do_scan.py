import datetime

import nmap
import requests
import pyfiglet
from flask import json

from modules.constants import post_headers, uploadUrl, base
from modules.python_get_local_ip import get_local_ip
from modules.python_get_username import get_anonymous_username
from modules.python_get_vulnerabilities import get_vulnerabilities
from modules.python_nmap_variables import nmap_flags_string
from modules.python_run_vuln import run_vuln


def send_scan_start_notification():
    try:
        # Define the message to be sent when the scan begins
        start_message = "Scan initiated. The scan is in progress..."

        # Send the start message as a query parameter in the GET request
        response = requests.get(base + "/c/console/scan-status",
                                params={"start_message": start_message}, headers=post_headers)

        # Check the response status and content
        if response.status_code == 200:
            print("Start message sent successfully.")
        else:
            print(f"Failed to send start message. Status code: {response.status_code}")

    except Exception as e:
        print(f"An error occurred while sending start message: {str(e)}")


def send_scan_complete_notification():
    try:
        # Define the message to be sent when the scan is complete
        end_message = "scan complete"

        # Send the start message as a query parameter in the GET request
        response = requests.get(base + "/c/console/scan-status",
                                params={"end_message": end_message}, headers=post_headers)

        # Check the response status and content
        if response.status_code == 200:
            print("End message sent successfully.")
        else:
            print(f"Failed to send start message. Status code: {response.status_code}")

    except Exception as e:
        print(f"An error occurred while sending start message: {str(e)}")


def do_scan(args):
    # Information for console when a scan has begun with an ASCII banner
    ascii_banner = pyfiglet.figlet_format("LOCAL NETWORK SCANNER")
    print(ascii_banner)
    print("-" * 50)
    print("SCAN INITIATED. YOU WILL RECEIVE CONFIRMATION WHEN IT IS COMPLETED.")
    print("-" * 50)
    print("SCANNING...")

    # Send notification to the console / UI that a scan has started
    send_scan_start_notification()

    try:
        payload_list = []  # Create a list to store payloads for each device

        local_ip = get_local_ip()  # Get the agent's local IP

        scanner = nmap.PortScanner()  # Set up nmap port scan

        # Begin nmap scan to get all devices on the network
        scanner.scan(local_ip + "/24", arguments="-sn --host-timeout 30s")
        # scanner.scan(local_ip, arguments="-sn --host-timeout 30s")

        result = list(scanner.all_hosts())

        # Loop each device from the scan above
        for host_ip in result:
            device_payload = {}  # Create a payload for each device

            device_payload['username'] = get_anonymous_username()  # Get username (anon/encoded for security)
            device_payload['scan_initiated'] = datetime.datetime.utcnow()  # Set date of when scan was initiated
            device_payload['ip'] = host_ip  # IP of the device

            # Scan the device
            scanner.scan(device_payload['ip'], arguments=nmap_flags_string + " --host-timeout 30s")

            for host in scanner.all_hosts():
                main_record = {}
                main_record["host"] = host
                main_record["state"] = scanner[host].state()

                # Check if "osmatch" exists in the scan results and is not empty
                if 'osmatch' in scanner[host] and len(scanner[host]['osmatch']) > 0:
                    main_record["os"] = scanner[host]['osmatch'][0]['name']
                else:
                    main_record["os"] = "OS detection not available"

                port_service = {}
                protocols = []
                os_families = []
                os_names = []

                # Check if the 'vendor' field is present in the host information
                if 'vendor' in scanner[host]:
                    mac_to_vendor = scanner[host]['vendor']

                    # Iterate through MAC addresses and their corresponding vendors
                    for mac_address, vendor_name in mac_to_vendor.items():
                        main_record['mac'] = mac_address
                        main_record['vendor'] = vendor_name
                else:
                    print("Vendor information not available for this host.")

                # Check if "tcp" exists in the scan results and is not empty
                if 'tcp' in scanner[host]:
                    for port, service in scanner[host]['tcp'].items():
                        port_service[port] = f"{service['product']} {service['version']} {service['name']}"
                else:
                    port_service = {}

                for proto in scanner[host].all_protocols():
                    port_list = scanner[host][proto].keys()

                    for port in port_list:
                        service = scanner[host][proto][port]
                        proto_record = {
                            'proto': proto,
                            'port': port,
                            'name': service['name'],
                            'state': service['state'],
                            'product': service['product'],
                            'version': service['version']
                        }
                        protocols.append(proto_record)

                # Check if "osclass" exists in the scan results and is not empty
                if 'osclass' in scanner[host]:
                    for osclass in scanner[host]['osclass']:
                        os_family = {
                            'osgen': osclass['osgen'],
                            'ostype': osclass['type']
                        }
                        os_families.append(os_family)
                else:
                    os_families = []

                # Check if "osmatch" exists in the scan results and is not empty
                if 'osmatch' in scanner[host]:
                    for osmatch in scanner[host]['osmatch']:
                        os_name = {
                            'osname': osmatch['name'],
                            'accuracy': osmatch['accuracy']
                        }
                        os_names.append(os_name)
                else:
                    os_names = []

                device_payload['main'] = main_record
                device_payload['port_service'] = port_service
                device_payload['protocols'] = protocols
                device_payload['os_family'] = os_families
                device_payload['os_name'] = os_names

                # Scan the device for vulnerabilities
                device_payload['vulners_scan'] = get_vulnerabilities(host)

                # Scan for further vulnerability details of the device
                device_payload['vulnerability_details'] = run_vuln(host)

                payload_list.append(device_payload)

        json_payload = json.dumps(payload_list)

        # Send the JSON payload of data with a POST request back to the console for uploading to the DB
        response = requests.post(uploadUrl, json=json_payload, headers=post_headers)

        # Update the console to notify that the scan has been completed
        print("-" * 50)
        print("SCAN COMPLETE.")
        print("-" * 50)

        # Send complete scan notification to the console / UI to notify it has ended
        send_scan_complete_notification()

        # Check the response status and content
        if response.status_code == 200:
            print("Request was successful.")
        else:
            print(f"Request failed with status code {response.status_code}:")
            print(response.text)

    except Exception as e:
        print(f"An error occurred: {str(e)}")
