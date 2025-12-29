# --- 构建阶段 ---
FROM node:18-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
ENV VITE_API_BASE_URL=/api
RUN npm run build

# --- 运行阶段 ---
FROM nginx:alpine
# 将构建出来的 dist 目录复制到 nginx 目录
COPY --from=builder /app/dist /usr/share/nginx/html
# 复制自定义的 nginx 配置 (解决 React Router 刷新 404 问题)
#COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

# 3. 复制启动脚本并赋予执行权限
COPY entrypoint.sh /docker-entrypoint.sh
RUN sed -i 's/\r$//' /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh
EXPOSE 80
ENTRYPOINT ["/docker-entrypoint.sh"]