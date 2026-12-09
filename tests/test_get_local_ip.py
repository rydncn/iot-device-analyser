import unittest
from unittest.mock import patch
from modules.python_get_local_ip import get_local_ip

class TestGetLocalIP(unittest.TestCase):
    @patch('platform.system')
    @patch('modules.python_get_local_ip.check_output')
    def test_get_local_ip_windows(self, mock_check_output, mock_platform_system):
        mock_platform_system.return_value = 'Windows'
        mock_check_output.return_value = b"IPv4DefaultGateway : 192.168.50.1"

        local_ip = get_local_ip()

        self.assertEqual(local_ip, "192.168.50.1")

    @patch('platform.system')
    @patch('socket.gethostbyname')
    @patch('os.popen')
    def test_get_local_ip_macos(self, mock_os_popen, mock_gethostbyname, mock_platform_system):
        mock_platform_system.return_value = 'Darwin'
        mock_os_popen.return_value.read.return_value = "   gateway: router.example\n"
        mock_gethostbyname.return_value = "192.168.50.1"

        local_ip = get_local_ip()

        self.assertEqual(local_ip, "192.168.50.1")

    # Add more test cases to cover Linux and other scenarios

if __name__ == '__main__':
    unittest.main()
