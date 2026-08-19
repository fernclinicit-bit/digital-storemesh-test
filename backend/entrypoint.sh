#!/bin/sh

# Wait for PostgreSQL to be ready
python -c "
import socket
import time
import os

db_host = os.environ.get('DB_HOST', 'db')
db_port = int(os.environ.get('DB_PORT', 5432))

print(f'Waiting for database at {db_host}:{db_port}...')
while True:
    try:
        with socket.create_connection((db_host, db_port), timeout=1):
            print('Database is ready!')
            break
    except (socket.timeout, ConnectionRefusedError):
        time.sleep(1)
"

# Run database migrations
echo "Running migrations..."
python manage.py migrate --noinput

# Collect static files
echo "Collecting static files..."
python manage.py collectstatic --noinput

# Start Django app via Gunicorn
echo "Starting server..."
exec gunicorn storemesh.wsgi:application --bind 0.0.0.0:8000
