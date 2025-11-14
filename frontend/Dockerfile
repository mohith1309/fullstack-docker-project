# ---------- Stage 1: Build React App ----------
FROM node:18-alpine AS build
WORKDIR /usr/src/app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy rest of the app and build production files
COPY . .
RUN npm run build

# ---------- Stage 2: Serve with Nginx ----------
FROM nginx:stable-alpine

# Copy the React build output to Nginx HTML folder
COPY --from=build /usr/src/app/build /usr/share/nginx/html
EXPOSE 80

# Fix React Router 404 by redirecting all routes to index.html
RUN echo 'server { \
    listen 80; \
    server_name localhost; \
    root /usr/share/nginx/html; \
    index index.html index.htm; \
    location / { \
        try_files $uri /index.html; \
    } \
    error_page 500 502 503 504 /index.html; \
}' > /etc/nginx/conf.d/default.conf

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
