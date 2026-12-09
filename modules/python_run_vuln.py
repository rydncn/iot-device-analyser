from nmap import nmap

from modules.python_nmap_variables import nmap_flags_string


def run_vuln(target_ip):
    scanner = nmap.PortScanner()
    scan_result = scanner.scan(target_ip, arguments=nmap_flags_string + " -Pn --script vuln")

    # Initialise an empty list to store vulnerability information
    vulnerabilities = []

    # Loop through the hosts in the scan result
    for host, host_data in scan_result['scan'].items():
        if 'tcp' in host_data:
            for port, port_data in host_data['tcp'].items():
                # Check if the 'script' key exists in the port data
                if 'script' in port_data:
                    # Extract the vulnerability information from the 'http-method-tamper' script
                    http_method_tamper_script = port_data['script'].get('http-method-tamper', '')

                    # Check if 'http_method_tamper_script' is not empty and contains valid information
                    if http_method_tamper_script.strip():
                        # Initialise a dictionary to store vulnerability details for this port
                        port_vulnerabilities = {
                            'host': host,
                            'port': port,
                            'vulnerabilities': [
                                {
                                    'description': http_method_tamper_script,
                                    'exploit_status': 'VULNERABLE (Exploitable)'
                                }
                            ]
                        }

                        # Add the port_vulnerabilities dictionary to the vulnerabilities list
                        vulnerabilities.append(port_vulnerabilities)

    return vulnerabilities
