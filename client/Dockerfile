# --- build: production Angular bundle ---
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Optional Google Analytics 4 measurement ID (G-...); empty disables analytics.
ARG GA_MEASUREMENT_ID=""
# Optional Google AdSense publisher ID (ca-pub-...); empty disables ads.
ARG ADSENSE_CLIENT_ID=""
RUN npm run build -- \
      --define "GA_MEASUREMENT_ID='${GA_MEASUREMENT_ID}'" \
      --define "ADSENSE_CLIENT_ID='${ADSENSE_CLIENT_ID}'"
# ads.txt uses the ID without the "ca-" prefix. No ID, no file (nginx returns 404).
RUN if [ -n "${ADSENSE_CLIENT_ID}" ]; then \
      printf 'google.com, %s, DIRECT, f08c47fec0942fa0\n' "${ADSENSE_CLIENT_ID#ca-}" \
        > dist/streams-ranking-app/browser/ads.txt; \
    fi

# --- runtime: nginx serving the static bundle ---
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/streams-ranking-app/browser /usr/share/nginx/html
EXPOSE 80
