# Phool Ghar

Flower bouquet builder (static HTML), deployed on AWS EC2 with Nginx.

## Git par push
    git init
    git add .
    git commit -m "Add flower UI"
    git branch -M main
    git remote add origin https://github.com/<username>/flower-ui.git
    git push -u origin main

## EC2
1. Ubuntu instance launch karein. Security group: SSH 22 (My IP), HTTP 80 (0.0.0.0/0).
2. Connect: ssh -i key.pem ubuntu@<public-IP>
3. Run:
       git clone https://github.com/<username>/flower-ui.git
       cd flower-ui
       bash deploy.sh
4. Open http://<public-IP>

## Update
    git pull && bash deploy.sh
# Web-code
