import os
import uuid
import unittest
from unittest.mock import patch
from modules.python_get_username import get_anonymous_username

class TestGetUsername(unittest.TestCase):
    @patch('platform.system')
    @patch.dict(os.environ, {'USERNAME': 'WindowsUser'})
    def test_get_anonymous_username_windows(self, mock_platform_system):
        mock_platform_system.return_value = 'Windows'

        username = get_anonymous_username()

        self.assertEqual(username, uuid.UUID("481acee3-f71f-051b-b1a2-16bd5b81ab20"))

    @patch('platform.system')
    @patch.dict(os.environ, {'SUDO_USER': 'MacUser'})
    def test_get_anonymous_username_macos(self, mock_platform_system):
        mock_platform_system.return_value = 'Darwin'

        username = get_anonymous_username()

        self.assertEqual(username, uuid.UUID("f4d70cab-4b0f-cc47-e010-58c8111307a3"))

    @patch('platform.system')
    def test_get_anonymous_username_unknown_os(self, mock_platform_system):
        mock_platform_system.return_value = 'UnknownOS'

        username = get_anonymous_username()

        # An unknown OS is hashed like any other name, so no real name is sent
        self.assertEqual(username, uuid.UUID("5bf49f55-64d9-9d4c-a5f7-d8eac2cd2eb3"))

if __name__ == '__main__':
    unittest.main()
