FROM node:20-alpine

WORKDIR /app

COPY package.json tsconfig.base.json ./
COPY backend ./backend
COPY packages ./packages

RUN npm install
RUN npm run build --workspace packages/shared && npm run build --workspace backend

WORKDIR /app/backend

EXPOSE 8080

CMD ["node", "dist/index.js"]
