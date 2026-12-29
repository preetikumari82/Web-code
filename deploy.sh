#!/bin/bash
# Ubuntu EC2 par repo folder ke andar chalayein: bash deploy.sh
set -e
cd "$(dirname "$0")"
sudo apt-get update
sudo apt-get install -y nginx
sudo cp index.html /var/www/html/index.html
sudo systemctl enable --now nginx
echo "Done. Browser mein kholein: http://<EC2-public-IP>"
