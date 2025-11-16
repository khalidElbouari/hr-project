FROM node:18-slim

# Install xmllint
RUN apt-get update && apt-get install -y libxml2-utils

WORKDIR /app

# Install dependencies
COPY package*.json ./
RUN npm install --production

# Copy source code
COPY src ./src

# (optionnel) copy only XSDs
# COPY src/data/xsd /app/src/data/xsd

CMD ["node", "src/server.js"]
