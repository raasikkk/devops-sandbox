from node:20-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --omit-dev

COPY . .

EXPOSE 4000

CMD ["node", "server.js"]
