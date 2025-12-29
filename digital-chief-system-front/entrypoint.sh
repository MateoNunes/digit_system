#!/bin/sh

# 检查是否传入了 BACKEND_URL 变量，如果没有，给个默认值防止报错
if [ -z "$BACKEND_URL" ]; then
    echo "Error: BACKEND_URL is not set!"
    # 这里可以给个默认值，或者直接退出
    export BACKEND_URL=http://127.0.0.1:3000/
fi

echo "Updating Nginx config with BACKEND_URL: $BACKEND_URL"

# 使用 envsubst 命令将 template 中的 ${BACKEND_URL} 替换为环境变量的值
# 并输出为最终的 default.conf
envsubst '${BACKEND_URL}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf

# 启动 Nginx (exec 确保 Nginx 成为主进程)
exec nginx -g "daemon off;"