# --- 阶段 1: 基础环境 ---
FROM node:18-alpine AS base

# 安装 libc6-compat
RUN apk add --no-cache libc6-compat

# --- 阶段 2: 安装依赖 ---
FROM base AS deps
WORKDIR /app

# 复制依赖文件
COPY package.json package-lock.json ./

# 使用 npm ci 进行纯净安装
RUN npm ci --legacy-peer-deps

# --- 阶段 3: 构建代码 ---
FROM base AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# 禁用 Next.js 的遥测数据收集
ENV NEXT_TELEMETRY_DISABLED=1

# 开始构建
# 注意：构建时如果需要 Dify 的 API URL，这里可能需要传入 ARG，或者确保代码里有兜底逻辑
RUN npm run build

# --- 阶段 4: 生产运行 (最终镜像) ---
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000

# 创建非 root 用户提高安全性 (可选，但推荐)
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# 1. 复制 public 目录 (重要：你的 vs/loader.js 等静态资源都在这里)
COPY --from=builder /app/public ./public

# 2. 复制构建出来的独立运行文件 (standalone)
# 注意：Next.js 会自动把 server.js 和必要的 node_modules 打包在这里
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./

# 3. 复制静态资源 (.next/static) 到正确位置
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# 切换用户
USER nextjs

# 暴露端口
EXPOSE 3000

# 启动命令 (Standalone 模式下直接运行 server.js)
CMD ["node", "server.js"]