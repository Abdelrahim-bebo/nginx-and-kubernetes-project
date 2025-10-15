FROM nginx:latest
COPY nginx.conf /etc/nginx/nginx.conf
COPY certs/nginx-selfsigned.crt /etc/nginx/certs/nginx-selfsigned.crt
COPY certs/nginx-selfsigned.key /etc/nginx/certs/nginx-selfsigned.key
COPY certs/dhparam.pem /etc/ssl/certs/dhparam.pem
COPY .htpasswd /etc/nginx/.htpasswd
