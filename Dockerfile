FROM node:20-slim

# Required by Prisma and HTTPS connections
RUN apt-get update \
    && apt-get install -y --no-install-recommends openssl ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /usr/src/app

COPY package.json package-lock.json ./
RUN HUSKY=0 npm ci

COPY prisma ./prisma
RUN npx prisma generate

COPY . .

EXPOSE 8899

CMD ["npm", "run", "dev"]
