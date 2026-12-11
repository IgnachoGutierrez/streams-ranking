# --- build: production Angular bundle ---
FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# Optional Google Analytics 4 measurement ID (G-...); empty disables analytics.
ARG GA_MEASUREMENT_ID=""
# Optional Google AdSense publisher ID: pub-<16 digits> (as AdSense shows it)
# or ca-pub-<16 digits> (as ad code uses it). Empty disables ads; any other
# value fails the build rather than silently shipping without ads.
ARG ADSENSE_CLIENT_ID=""
# Optional operator name and contact email for the privacy policy page; empty
# leaves them out. Free text, so Node JSON-encodes them for --define: quotes,
# apostrophes and accents are safe.
ARG SITE_OPERATOR=""
ARG SITE_CONTACT_EMAIL=""
# Stray whitespace and quotes are dropped, and the ID is normalized to
# ca-pub-..., the form the bundle expects. ads.txt uses pub-... instead.
# No ID, no ads.txt (nginx returns 404).
RUN set -eu; \
    id="$(printf '%s' "${ADSENSE_CLIENT_ID}" | tr -d ' \t\r"'"'")"; \
    case "$id" in pub-*) id="ca-$id" ;; esac; \
    if [ -n "$id" ] && ! printf '%s' "$id" | grep -Eq '^ca-pub-[0-9]{16}$'; then \
      echo "ADSENSE_CLIENT_ID='${ADSENSE_CLIENT_ID}' is not an AdSense publisher ID." >&2; \
      echo "Expected pub-<16 digits> or ca-pub-<16 digits>, or empty to disable ads." >&2; \
      exit 1; \
    fi; \
    npm run build -- \
      --define "GA_MEASUREMENT_ID='${GA_MEASUREMENT_ID}'" \
      --define "ADSENSE_CLIENT_ID='$id'" \
      --define "SITE_OPERATOR=$(node -p 'JSON.stringify((process.env.SITE_OPERATOR || "").trim())')" \
      --define "SITE_CONTACT_EMAIL=$(node -p 'JSON.stringify((process.env.SITE_CONTACT_EMAIL || "").trim())')"; \
    if [ -n "$id" ]; then \
      printf 'google.com, %s, DIRECT, f08c47fec0942fa0\n' "${id#ca-}" \
        > dist/streams-ranking-app/browser/ads.txt; \
    fi

# --- runtime: nginx serving the static bundle ---
FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/streams-ranking-app/browser /usr/share/nginx/html
EXPOSE 80
