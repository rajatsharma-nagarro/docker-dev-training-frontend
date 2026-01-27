# Use Node.js for building and running the app
FROM node:18

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the app source
COPY . .

# Expose the React dev server port
EXPOSE 3000

# Start the development server
CMD ["npm", "start"]
