# Etapa 1: Construcción de los assets estáticos con Vite
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ARG VITE_API_URL=""
ENV VITE_API_URL=${VITE_API_URL}

ARG VITE_VISITS_API_URL=""
ENV VITE_VISITS_API_URL=${VITE_VISITS_API_URL}

RUN npm run build

# Etapa 2: Servidor ligero con Nginx para servir la SPA
FROM nginx:alpine AS runner

# Puerto configurable por Vercel ($PORT) o 80 por defecto
ENV PORT=80

COPY --from=builder /app/dist /usr/share/nginx/html

# Configuración de Nginx con fallback SPA para React Router
RUN mkdir -p /etc/nginx/templates && printf 'server {\n\
    listen ${PORT};\n\
    server_name _;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
\n\
    location / {\n\
        try_files $uri $uri/ /index.html;\n\
    }\n\
\n\
    location ~* \\.(js|css|png|jpg|jpeg|gif|ico|svg|woff2?)$ {\n\
        expires 1y;\n\
        add_header Cache-Control "public, immutable";\n\
    }\n\
}\n' > /etc/nginx/templates/default.conf.template

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
