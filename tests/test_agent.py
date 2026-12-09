import unittest
from unittest.mock import MagicMock, patch

from agent import poll_once
from modules.python_do_scan import do_scan


class TestAgent(unittest.TestCase):
    @patch('agent.requests.get')
    def test_scan_command_queues_a_scan(self, mock_get):
        mock_get.return_value.text = '{"command": "do a local scan"}'
        aw = MagicMock()

        with patch('builtins.print'):
            poll_once(aw)

        aw.queueFunction.assert_called_once_with(do_scan, (2,))

    @patch('agent.requests.get')
    def test_no_command_queues_nothing(self, mock_get):
        mock_get.return_value.text = '{"message": "No commands in the queue"}'
        aw = MagicMock()

        with patch('builtins.print'):
            poll_once(aw)

        aw.queueFunction.assert_not_called()

    @patch('agent.requests.get')
    def test_bad_reply_is_survived(self, mock_get):
        mock_get.return_value.text = 'not json'
        aw = MagicMock()

        with patch('builtins.print'):
            poll_once(aw)

        aw.queueFunction.assert_not_called()


if __name__ == '__main__':
    unittest.main()
