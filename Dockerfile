FROM nginx:stable-alpine

LABEL maintainer="devops-hawk"
LABEL app="erp-frontend"

WORKDIR /app

# copy folder build from build stage
COPY build /usr/share/nginx/html
COPY nginx/nginx.conf /etc/nginx/nginx.conf
COPY nginx/site.conf /etc/nginx/conf.d/default.conf

# set non root container
RUN chown -R nginx:nginx /var/cache/nginx && \
    chown -R nginx:nginx /var/log/nginx && \
    chown -R nginx:nginx /etc/nginx/conf.d && \
    chown -R nginx:nginx /app && chmod -R 755 /app
RUN touch /var/run/nginx.pid && \
    chown -R nginx:nginx /var/run/nginx.pid
USER nginx

RUN rm -rf nginx

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]