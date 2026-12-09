import os
import unittest

# The console reads its database at import, so point it at memory first.
os.environ['DATABASE_URL'] = 'sqlite://'

from console_in_the_cloud import app, db, JSONData  # noqa: E402


class TestConsoleApp(unittest.TestCase):
    def setUp(self):
        app.config['TESTING'] = True
        self.app = app.test_client()
        self.ctx = app.app_context()
        self.ctx.push()
        db.create_all()

    def tearDown(self):
        db.session.remove()
        db.drop_all()
        self.ctx.pop()

    def test_database_connection(self):
        response = self.app.get('/scans')
        self.assertEqual(response.status_code, 200)

    def test_insert_and_retrieve_data(self):
        new_data = JSONData(user_id="test_user", data={"key": "value"})
        db.session.add(new_data)
        db.session.commit()

        response = self.app.get(f'/scans/{new_data.id}')
        self.assertEqual(response.status_code, 200)
        data = response.get_json()
        self.assertEqual(data["user_id"], "test_user")
        self.assertEqual(data["data"], {"key": "value"})

    def test_upload_error_does_not_leak_details(self):
        # Not the JSON string the agent sends, so the console fails inside
        response = self.app.post('/c/console/upload', json={"not": "a payload"})
        self.assertEqual(response.status_code, 500)
        self.assertEqual(response.get_json(), {"error": "Could not store the upload"})


if __name__ == '__main__':
    unittest.main()
