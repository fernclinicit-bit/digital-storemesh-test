# --- Build Stage ---
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package configuration files
COPY package.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the React application
RUN npm run build

# --- Production / Preview Stage ---
FROM node:18-alpine

WORKDIR /app

# Copy built assets and configurations from build stage
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/vite.config.js ./vite.config.js

# Install all dependencies (including devDependencies like vite and react plugins needed for preview config loading)
RUN npm install

EXPOSE 3000

# Serve the static files using Vite preview
CMD ["npm", "run", "preview"]
