FROM cgr.dev/chainguard/node:latest-dev AS build
WORKDIR /home/node
RUN npm pack swagger-ui-dist@5.36.0 && tar xzf swagger-ui-dist-5.36.0.tgz

FROM cgr.dev/chainguard/nginx:latest
COPY swagger/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /home/node/package/swagger-ui.css /home/node/package/swagger-ui-bundle.js /usr/share/nginx/html/
COPY swagger/index.html swagger/init.js /usr/share/nginx/html/
COPY openapi/openapi.yaml /usr/share/nginx/html/
