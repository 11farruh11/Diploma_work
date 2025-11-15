#!/bin/bash

echo "Installing Python dependencies..."
pip install -r requirements.txt

echo "Running migrations..."
python manage.py migrate

echo "Creating superuser (optional)..."
python manage.py createsuperuser

echo "Collecting static files..."
python manage.py collectstatic --noinput

echo "Setup complete! Run: python manage.py runserver"
