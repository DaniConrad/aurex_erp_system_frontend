# syntax=docker/dockerfile:1

FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS runtime

# The official Nginx entrypoint renders templates from
# /etc/nginx/templates/*.template into /etc/nginx/conf.d/*.conf using envsubst.
COPY docker/nginx.conf /etc/nginx/templates/default.conf.template

# Validate required runtime variables before template rendering.
COPY docker/00-validate-env.sh /docker-entrypoint.d/00-validate-env.sh
RUN chmod +x /docker-entrypoint.d/00-validate-env.sh

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
