# Use the lightweight Nginx web server
FROM nginx:alpine

# Copy our HTML webpage into Nginx's web directory
COPY index.html /usr/share/nginx/html/index.html

# Expose port 80 for web traffic
EXPOSE 80