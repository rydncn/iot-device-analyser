import os
import platform
import re
import socket
from subprocess import check_output, CalledProcessError


def get_local_ip():
    # https://github.com/aquasecurity/kube-hunter/issues/516
    # Check if the script is running on a Windows operating system
    if platform.system() == 'Windows':
        try:
            # Run the PowerShell command to get the IPv4DefaultGateway
            src_ip = check_output([
                "powershell",
                "-NoLogo",
                "-NoProfile",
                "-NonInteractive",
                "-ExecutionPolicy",
                "bypass",
                "-Command",
                "& {Get-NetRoute -DestinationPrefix '0.0.0.0/0' | Select-Object -First 1 | Get-NetIPConfiguration}"
            ], shell=True).decode().strip()

            # Extract the gateway IP using regular expressions
            pattern = r'IPv4DefaultGateway\s+:\s+(\S+)'
            match = re.search(pattern, src_ip)

            if match:
                gateway_ip = match.group(1)
                print("Gateway IP:", gateway_ip)
                return gateway_ip
            else:
                print("Gateway IP not found")
                return None

        except CalledProcessError as e:
            print("Error running PowerShell command:", e)
    elif platform.system() == 'Linux':
        # UNTESTED: Check if the script is running on a Linux operating system
        from pyroute2 import IPDB

        try:
            ip = IPDB()
            # interface index:
            print(ip.routes['default']['oif'])
            # interface details:
            print(ip.interfaces[ip.routes['default']['oif']])
            # release DB
            ip.release()
        except CalledProcessError as e:
            print("Error running pyroute2 command:", e)
            return None
    elif platform.system() == 'Darwin':  # 'Darwin' represents macOS
        try:
            output = os.popen("route get default").read()
            lines = output.split('\n')
            for line in lines:
                if "gateway" in line:
                    parts = line.split()
                    gateway = parts[1]

                    # Check if the gateway is an IP address, not a hostname
                    if re.match(r'^\d+\.\d+\.\d+\.\d+$', gateway):
                        return gateway
                    else:
                        # Try to resolve the hostname to an IP address
                        try:
                            resolved_ip = socket.gethostbyname(gateway)
                            return resolved_ip
                        except socket.error:
                            pass

        except Exception as e:
            pass

        return None
    else:
        print("Unsupported operating system.")
    return None
