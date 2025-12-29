# 使用轻量级 Node 镜像
FROM node:18-alpine

WORKDIR /src

# 复制依赖定义
COPY package*.json ./

# 安装依赖 
RUN npm install --production

# 复制源代码
COPY . .

# 暴露端口 (假设后端是3000)
EXPOSE 3000

# 启动命令
CMD ["node", "app.js"]