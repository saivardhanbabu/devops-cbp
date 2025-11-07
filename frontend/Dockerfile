# ---------- Stage 1: Build ----------
FROM node:18-alpine as build
WORKDIR /app

# Copy and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the source
COPY . .

# Fix react-scripts permission issue (important!)
RUN chmod +x node_modules/.bin/react-scripts

# Build the app
RUN npm run build


# ---------- Stage 2: Serve ----------
FROM nginx:stable-alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
