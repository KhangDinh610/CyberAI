# ==========================================
# Stage 1: Build Frontend Artifacts
# ==========================================
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files and install dependencies
COPY package.json package-lock.json* ./
RUN npm ci || npm install

# Copy source code and build
COPY . .
ARG VITE_GEMINI_API_KEY=""
ARG VITE_GEMINI_MODEL="gemini-2.5-flash"
ENV VITE_GEMINI_API_KEY=$VITE_GEMINI_API_KEY
ENV VITE_GEMINI_MODEL=$VITE_GEMINI_MODEL

RUN npm run build

# ==========================================
# Stage 2: Production Nginx Server for Cloud Run
# ==========================================
FROM nginx:alpine-slim

# Copy custom Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built static assets from Stage 1
COPY --from=build /app/dist /usr/share/nginx/html

# Cloud Run defaults to port 8080
EXPOSE 8080

# Start Nginx server with dynamic PORT environment variable support
CMD ["/bin/sh", "-c", "sed -i 's/8080/'\"${PORT:-8080}\"'/g' /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]
