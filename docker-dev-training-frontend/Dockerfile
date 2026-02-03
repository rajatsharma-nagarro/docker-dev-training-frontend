# ---- Build Stage ----
# Use official Node.js image to build the React app
FROM node:18 AS build

# Set working directory for build
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the app source code
COPY . .

# Build the React app for production
RUN npm run build

# ---- Runtime Stage ----
# Use Nginx to serve the static build files
FROM nginx:1.25-alpine

# Set maintainer label
LABEL maintainer="RajatSharma"

# Remove default Nginx static assets
RUN rm -rf /usr/share/nginx/html/*

# Copy built React app from build stage
COPY --from=build /app/build /usr/share/nginx/html

# Expose port 3000 (optional, but default Nginx uses 80)
EXPOSE 80

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]