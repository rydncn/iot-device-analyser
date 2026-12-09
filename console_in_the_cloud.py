import os
from flask import Flask, jsonify, request, json
import threading
import datetime
import queue
from flask_sqlalchemy import SQLAlchemy
from flask_restful import Api, Resource
from flask_cors import CORS
from dateutil import parser

app = Flask(__name__)
command_queue = queue.Queue()
upload_condition = threading.Condition()
connected_agents = 0  # Initialise the connected_agents as 0

# Set up SQLite DB
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL', 'sqlite:///agents.db')  # SQLite database
db = SQLAlchemy(app)
api = Api(app)

# Configure CORS
CORS(app, origins=['http://localhost:5173'])
app.config['CORS_ORIGINS'] = ['http://localhost:5173']

@app.before_request
def remove_server_header():
    request.environ['Server'] = ''

@app.after_request
def add_security_headers(response):
    response.headers['X-Content-Type-Options'] = 'nosniff'
    return response

# Class for storing the JSONData in the DB
class JSONData(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.String(50))
    timestamp = db.Column(db.DateTime, default=datetime.datetime.utcnow())
    data = db.Column(db.JSON)


# API resource for getting a specific scan by ID or all scans
class ScanResource(Resource):
    def get(self, id=None):
        if id is not None:
            # Get a specific scan by ID
            scan = JSONData.query.get(id)
            if scan:
                user_data = {
                    "id": scan.id,
                    "user_id": scan.user_id,
                    "timestamp": str(scan.timestamp),
                    "data": scan.data
                }
                return jsonify(user_data)
            return jsonify({"message": "Scan not found"}), 404
        else:
            # Get all scans
            scans = JSONData.query.all()
            scan_list = [
                {
                    "id": scan.id,
                    "user_id": scan.user_id,
                    "timestamp": str(scan.timestamp),
                    "data": scan.data
                }
                for scan in scans
            ]
            return jsonify({"scans": scan_list})


# Use '/scans' to get all scans or '/scans/<id> for specific one
api.add_resource(ScanResource, '/scans', '/scans/<int:id>')


# API resource for getting a specific user by ID or all users
class UserResource(Resource):
    def get(self, user_id=None):
        if user_id is None:
            users = JSONData.query.all()
            user_dict = {}  # Use a dictionary to store unique users by user_id
            for user in users:
                if user.user_id not in user_dict:
                    # If user_id is not in the dictionary, add a new entry with an empty list for scans
                    user_dict[user.user_id] = {
                        "id": user.id,
                        "user_id": user.user_id,
                        "timestamp": str(user.timestamp),
                        "data": user.data,
                        "scans": []
                    }
                # Append the new scan to the existing user entry
                user_dict[user.user_id]["scans"].append({
                    "timestamp": str(user.timestamp),
                    "data": user.data
                })

            # Convert the dictionary values back to a list
            user_list = list(user_dict.values())

            return {"users": user_list}
        else:
            users = JSONData.query.filter_by(user_id=user_id).all()
            if users:
                user_list = [{"id": user.id, "user_id": user.user_id, "timestamp": str(user.timestamp),
                              "data": user.data} for user in users]
                return {"users": user_list}
            return {"message": "User not found"}, 404


# Use '/users' to get all users or '/users/<user_id> for specific one
api.add_resource(UserResource, '/users', '/users/<string:user_id>')


# API resource for getting all vulnerabilities
class VulnerabilityResource(Resource):
    def get(self):
        try:
            # Retrieve records from the database
            vulnerability_records = JSONData.query.all()

            # Define a list to store simplified 'vulners_scan' and 'vulnerability_details' data from all records
            all_vulnerabilities_data = []

            # Iterate through the records and simplify data
            for record in vulnerability_records:
                data = record.data
                username = data[0].get('username', '')  # Extract the username from the data

                # Extract and simplify 'vulners_scan' data
                if isinstance(data, list):
                    for item in data:
                        if item.get("vulners_scan"):
                            vulners_scan_data = [
                                {
                                    "host": vulners_item["host"],
                                    "port": vulners_item["port"],
                                    "username": username,
                                    "vulnerabilities": vulners_item["vulnerabilities"]
                                }
                                for vulners_item in item["vulners_scan"]
                            ]
                            all_vulnerabilities_data.extend(vulners_scan_data)

                        # Extract and simplify 'vulnerability_details' data for each item in 'data'
                        if item.get("vulnerability_details"):
                            vulnerability_details_data = [
                                {
                                    "host": details["host"],
                                    "port": details["port"],
                                    "username": username,
                                    "vulnerabilities": details["vulnerabilities"]
                                }
                                for details in item["vulnerability_details"]
                            ]
                            all_vulnerabilities_data.extend(vulnerability_details_data)

            # Now, 'all_vulnerabilities_data' contains the simplified data from both 'vulners_scan' and
            # 'vulnerability_details'
            return jsonify(all_vulnerabilities_data)

        except Exception as e:
            # The detail goes to the log, never to the caller
            app.logger.exception("Could not list vulnerabilities: %s", e)
            return jsonify({"error": "Could not list vulnerabilities"}), 500


# Use '/vulnerabilities' to get all vulnerabilities found
api.add_resource(VulnerabilityResource, '/vulnerabilities')


# Use '/generate-report?start_date=2023-01-01&end_date=2023-12-31' to get scans and add them to a PDF report
class ReportResource(Resource):
    def get(self):
        # Get scans between two dates
        scans_query = JSONData.query

        # Access query parameters directly from request.args
        start_date_str = request.args.get('start_date')
        end_date_str = request.args.get('end_date')

        # Rest of your code
        print(start_date_str)
        print(end_date_str)

        if start_date_str and end_date_str:
            start_date = parser.parse(start_date_str).date()
            end_date = parser.parse(end_date_str).date()
            scans_query = scans_query.filter(JSONData.timestamp.between(start_date, end_date))

        scans = scans_query.all()

        scan_list = [
            {
                "id": scan.id,
                "user_id": scan.user_id,
                "timestamp": str(scan.timestamp),
                "data": scan.data
            }
            for scan in scans
        ]

        # Set the correct Content-Type header for JSON
        return jsonify({"scans": scan_list})


# Add the new endpoint to the API
api.add_resource(ReportResource, '/generate-report')


# Agent calls this in infinite loop to get command instructions
@app.route("/c/console/commands", methods=['GET'])
def commands():
    now = datetime.datetime.now()

    with upload_condition:
        upload_condition.wait()

    later = datetime.datetime.now()

    elapsed = later - now

    result = {
        "command": command_queue.get(),
        "you waited": f'{elapsed}'
    }

    return jsonify(result)


# React UI calls this from 'doscan' button
@app.route("/c/console/doscan", methods=['GET'])
def doscan():
    # The rest of your doscan logic for initiating the scan
    command_queue.put("do a local scan")
    with upload_condition:
        upload_condition.notify_all()

    response_data = {
        "msg": "scan initiated",
    }

    return jsonify(response_data)


# React UI uses this to get the status of the scan(s) that are running
@app.route("/c/console/scan-status", methods=['GET'])
def scan_status():
    global connected_agents

    # Check if the "start_message" query parameter is present in the request
    start_message = request.args.get("start_message")

    if start_message:
        # Handle the start message
        print("Received start message:", start_message)

        # Increment the agent count when a new agent connects
        connected_agents += 1

    # Check if the "end_message" query parameter is present in the request
    end_message = request.args.get("end_message")

    if end_message:
        # Handle the end message
        print("Received end message:", end_message)

        # Reduce the agent count when a scan completes
        connected_agents -= 1

    # Include the agent count in the response
    response_data = {
        "msg": "scan initiated",
        "connected_agents": connected_agents  # Include the agent count in the response
    }

    return jsonify(response_data)


# Agent calls with result of completing a local network scan
@app.route("/c/console/upload", methods=['POST'])
def upload():
    try:
        # Get the JSON payload as a string from the request
        payload_str = request.get_json()

        payload = json.loads(payload_str)

        if payload is None:
            return jsonify({"error": "Invalid JSON payload"}), 400

        first_item = payload[0]

        username = first_item['username']
        date_time = datetime.datetime.now()

        # Store the scan data in the DB
        new_data = JSONData(user_id=username, timestamp=date_time, data=payload)
        db.session.add(new_data)
        db.session.commit()

        return jsonify({"msg": "uploaded successfully"})

    except Exception as e:
        # The detail goes to the log, never to the caller
        app.logger.exception("Could not store the upload: %s", e)
        return jsonify({"error": "Could not store the upload"}), 500


def command_handler():
    while True:
        try:
            with upload_condition:
                upload_condition.wait()

            # Dequeue and process commands
            while not command_queue.empty():
                command = command_queue.get()
                # Process the command, e.g., initiate a scan

        except Exception as e:
            print("Error in command handler:", str(e))


if __name__ == '__main__':
    # Start the command handler thread
    command_thread = threading.Thread(target=command_handler)
    command_thread.daemon = True
    command_thread.start()

    with app.app_context():
        db.create_all()

    # Listens on localhost only, with Flask's debugger off unless FLASK_DEBUG=1.
    # The console has no authentication: see "What I'd change now" in the README.
    app.run(threaded=True, debug=os.environ.get('FLASK_DEBUG') == '1')
