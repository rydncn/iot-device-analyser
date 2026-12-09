import os
import platform
import hashlib
import uuid


def get_anonymous_username():
    if platform.system() == 'Windows':
        username = os.environ.get('USERNAME')
    elif platform.system() == 'Darwin':  # 'Darwin' represents macOS
        username = os.environ.get('SUDO_USER')
    else:
        username = "Unknown OS"  # Handle other operating systems

    # Create a SHA256 hash of the username
    hash_object = hashlib.sha256(username.encode())
    hash_hex = hash_object.hexdigest()

    hash_hex = hash_hex[:32]

    # Convert the hash to a UUID
    uuid_from_string = uuid.UUID(hash_hex)

    # Set username to new UUID for anonymity
    username = uuid_from_string

    return username
