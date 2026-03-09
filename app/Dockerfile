FROM oven/bun:1.2.5

WORKDIR /app

COPY package.json bun.lock* tsconfig.json ./
RUN bun install

COPY src ./src

EXPOSE 3000
#CMD ["bun", "start"]
CMD ["bun", "run", "dev"]
