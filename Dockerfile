# Stage 1: Build the Frontend (React + Vite)
FROM node:20-alpine AS frontend-builder
WORKDIR /app/frontend

COPY frontend/package*.json ./
RUN npm install

COPY frontend/ ./
RUN npm run build

# Stage 2: Setup the Backend (Express)
FROM node:20-alpine
WORKDIR /app/backend

COPY backend/package*.json ./
RUN npm install --production

# Copy backend source code
COPY backend/ ./

# Copy the frontend build artifacts to parallel directory expected by server.js
COPY --from=frontend-builder /app/frontend/dist /app/frontend/dist

# Cloud Run environment variables
ENV NODE_ENV=production
ENV PORT=8080

EXPOSE 8080

CMD ["node", "server.js"]
