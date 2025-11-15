# 1. Use official Playwright image (with all browsers)
FROM mcr.microsoft.com/playwright:v1.38.0-focal

# 2. Set work directory
WORKDIR /work

# 3. Copy only files for caching
COPY package.json package-lock.json* ./

# 4. Install dependencies
RUN npm ci

# 5. Copy the full project into the container
COPY . .

# 6. Install Playwright browsers (already preinstalled, but ensures consistency)
RUN npx playwright install --with-deps

# 7. Run Playwright tests, commands to be separated.
CMD ["npx", "playwright", "test"]
