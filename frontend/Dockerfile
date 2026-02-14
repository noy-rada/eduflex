# Use an official Node.js runtime as the base image
FROM node:20

# Set the working directory inside the container
WORKDIR /app

# Copy package files first for efficient caching
COPY package.json package-lock.json ./

# Install dependencies
RUN npm install --legacy-peer-deps

# Copy the rest of the application files
COPY . .

# Build the React app
RUN npm run build

# Use a lightweight server to serve the build
RUN npm install -g serve

# Expose port 3000
EXPOSE 3000

# Start the production server
CMD ["serve", "-s", "dist", "-l", "3000"]
