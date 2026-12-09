from nmap import nmap

from modules.python_nmap_variables import nmap_flags_string


def get_vulnerabilities(target_ip):
    scanner = nmap.PortScanner()
    scan_result = scanner.scan(target_ip, arguments=nmap_flags_string + " --script vulners")

    # Initialise an empty list to store vulnerability information
    vulnerabilities = []

    # Loop through the hosts in the scan result
    for host, host_data in scan_result['scan'].items():
        if 'tcp' in host_data:
            for port, port_data in host_data['tcp'].items():
                # Check if the 'script' key exists in the port data
                if 'script' in port_data:
                    # Extract the vulnerability information from the 'vulners' script
                    vulners_script = port_data['script'].get('vulners', '')

                    # Check if 'vulners_script' is not empty and contains valid information
                    if vulners_script.strip():
                        # Split the script output by line
                        vulners_lines = vulners_script.split('\n')

                        # Initialize a dictionary to store vulnerability details for this port
                        port_vulnerabilities = {}

                        for line in vulners_lines:
                            # Split each line by tabs and extract the relevant information
                            parts = line.split('\t')
                            # (parts)

                            if len(parts) >= 4:
                                cve_id, cve_score, cve_link = parts[1], parts[2], parts[3]

                                # Store the vulnerability information in the dictionary
                                port_vulnerabilities[cve_id] = {
                                    'cvss_score': cve_score,
                                    'cve_link': cve_link
                                }

                        # Add the vulnerability information for this port to the list
                        vulnerabilities.append({
                            'host': host,
                            'port': port,
                            'vulnerabilities': port_vulnerabilities
                        })

    return vulnerabilities
