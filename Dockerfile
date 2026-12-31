# Step 1: Node se website build karo
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Step 2: bani hui files Nginx se chalao
FROM nginx:alpine
COPY --from=build /app/out /usr/share/nginx/html
EXPOSE 80
