# Convert the args for proper usage on the CLI -
# https://www.freecodecamp.org/news/enhance-nmap-with-python/#how-to-write-an-easy-button-network-ccanner-that-uses-nmap
# https://nmap.org/book/mayo-scan.html
NMAP_HOME_NETWORK_DEFAULT_FLAGS = {
    '-n': 'Never do DNS resolution',
    '-sS': 'TCP SYN scan, recommended',
    # '-p-': 'All ports',
    '-sV': 'Probe open ports to determine service/version info',
    '-O': 'OS Probe. Requires sudo/ root',
    '-T5': 'Aggressive timing template',
    '-PE': 'Enable this echo request behavior. Good for internal networks',
    # '-F': 'Cut number of scanned ports to 100',
    '-top-ports 2000': 'scan top 2000 ports',
    '--version-intensity 5': 'Set version scan intensity. Default is 7',
    '--disable-arp-ping': 'No ARP or ND Ping',
    '--max-rtt-timeout 100ms': 'rtt timeout',
    '--min-hostgroup 100': 'Hostgroup (batch of hosts scanned concurrently) size',
    '--min-parallelism 100': 'Number of probes that may be outstanding for a host group',
    '--osscan-limit': 'Limit OS detection to promising targets',
    '--max-os-tries 1': 'Maximum number of OS detection tries against a target',
    '-A': '',
    '-v': '',
}
# Convert the flags into a list
__NMAP__FLAGS__ = list(NMAP_HOME_NETWORK_DEFAULT_FLAGS.keys())

# Join the list of flags into a string with spaces in between
nmap_flags_string = " ".join(__NMAP__FLAGS__)
