import unittest
from unittest.mock import patch
from modules.python_run_vuln import run_vuln

class TestRunVuln(unittest.TestCase):
    @patch('nmap.nmap.PortScanner')
    def test_run_vuln_valid_scan_result(self, mock_port_scanner):
        # Mock the behavior of the nmap.PortScanner class
        mock_port_scanner.return_value.scan.return_value = {
            'scan': {
                '192.168.1.1': {
                    'tcp': {
                        '80': {
                            'script': {
                                'http-method-tamper': 'Some vulnerability details'
                            }
                        }
                    }
                }
            }
        }

        target_ip = '192.168.1.1'
        vulnerabilities = run_vuln(target_ip)

        # Add assertions to verify the expected behavior of the function
        self.assertEqual(len(vulnerabilities), 1)
        self.assertEqual(vulnerabilities[0]['host'], '192.168.1.1')
        self.assertEqual(vulnerabilities[0]['port'], '80')
        self.assertEqual(len(vulnerabilities[0]['vulnerabilities']), 1)

        vulnerability = vulnerabilities[0]['vulnerabilities'][0]
        self.assertEqual(vulnerability['description'], 'Some vulnerability details')
        self.assertEqual(vulnerability['exploit_status'], 'VULNERABLE (Exploitable)')

    @patch('nmap.nmap.PortScanner')
    def test_run_vuln_no_vulnerabilities(self, mock_port_scanner):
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
        vulnerabilities = run_vuln(target_ip)

        # Add assertions to verify the expected behavior when no vulnerabilities are found
        self.assertEqual(len(vulnerabilities), 0)

if __name__ == '__main__':
    unittest.main()
