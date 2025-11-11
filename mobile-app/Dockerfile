# Use Node.js 18 LTS as the base image
FROM node:18-alpine

# Install dependencies for React Native
RUN apk add --no-cache \
    bash \
    curl \
    git \
    openjdk11-jdk \
    python3 \
    py3-pip \
    android-tools

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy the rest of the application code
COPY . .

# Create a non-root user
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001

# Change ownership of the app directory to the nodejs user
RUN chown -R nextjs:nodejs /app
USER nextjs

# Expose ports for development
EXPOSE 19000
EXPOSE 19001
EXPOSE 19002

# Command to run the application
CMD ["npm", "start"]