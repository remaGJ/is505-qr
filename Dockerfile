FROM node:24-alpine AS build
WORKDIR /app
COPY build.mjs index.html LICENSE dashboard.js dashboard.css store.js roster-csv.js generador.html qrcode.js THIRD_PARTY_NOTICES.md ./
RUN node build.mjs

FROM node:24-alpine AS runtime
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000
WORKDIR /app
COPY --chown=node:node --from=build /app/dist ./dist
COPY --chown=node:node api ./api
COPY --chown=node:node server ./server
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD node -e "fetch('http://127.0.0.1:3000/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server/local.mjs"]
