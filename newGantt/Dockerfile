# --- 阶段 1: 构建 ---
FROM node:20-alpine AS builder

WORKDIR /app

# 复制依赖定义
COPY package*.json ./

# 安装依赖
RUN npm ci

# 复制源码 (注意这里是 COPY . .)
COPY . .

# 注入环境变量 (如果 Vite 构建时需要)
# 注意：Vite 是构建时注入变量，ARG 必须在 build 之前声明
ARG VITE_SILICONFLOW_API_KEY
ENV VITE_SILICONFLOW_API_KEY=$VITE_SILICONFLOW_API_KEY

# 构建
RUN npm run build

# --- 阶段 2: 生产环境 ---
FROM nginx:alpine

# 1. 删除默认配置
RUN rm /etc/nginx/conf.d/default.conf

# 2. 复制我们准备好的 nginx.conf (假设你按第一步创建了文件)
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 3. 复制构建产物
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]