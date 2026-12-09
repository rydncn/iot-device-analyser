import unittest
from unittest.mock import patch
from modules.python_get_vulnerabilities import get_vulnerabilities

class TestGetVulnerabilities(unittest.TestCase):
    @patch('nmap.nmap.PortScanner')
    def test_get_vulnerabilities_valid_scan_result(self, mock_port_scanner):
        # Mock the behavior of the nmap.PortScanner class
        mock_port_scanner.return_value.scan.return_value = {
            'scan': {
                '192.168.1.1': {
                    'tcp': {
                        '80': {
                            'script': {
                                'vulners': '\tCVE-1234\t7.5\thttps://example.com/cve-1234\n'
                            }
                        }
                    }
                }
            }
        }

        target_ip = '192.168.1.1'
        vulnerabilities = get_vulnerabilities(target_ip)

        # Add assertions to verify the expected behavior of the function
        self.assertEqual(len(vulnerabilities), 1)
        self.assertEqual(vulnerabilities[0]['host'], '192.168.1.1')
        self.assertEqual(vulnerabilities[0]['port'], '80')
        self.assertEqual(len(vulnerabilities[0]['vulnerabilities']), 1)

        vulnerability = vulnerabilities[0]['vulnerabilities']['CVE-1234']
        self.assertEqual(vulnerability['cvss_score'], '7.5')
        self.assertEqual(vulnerability['cve_link'], 'https://example.com/cve-1234')

    @patch('nmap.nmap.PortScanner')
    def test_get_vulnerabilities_no_vulnerabilities(self, mock_port_scanner):
        # Mock the behavior of the nmap.PortScanner class to simulate no vulnerabilities found
        mock_port_scanner.return_value.scan.return_value = {
            'scan': {
                '192.168.1.1': {
                    'tcp': {
                        '80': {
                            'script': {}
                        }
                    }
                }
            }
        }

        target_ip = '192.168.1.1'
        vulnerabilities = get_vulnerabilities(target_ip)

        # Add assertions to verify the expected behavior when no vulnerabilities are found
        self.assertEqual(len(vulnerabilities), 0)

if __name__ == '__main__':
    unittest.main()
