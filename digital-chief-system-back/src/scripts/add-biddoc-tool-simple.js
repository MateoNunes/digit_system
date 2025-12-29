// 简化版工具注册脚本，提供更详细的错误信息和手动SQL输出

console.log('=== 招标文件剖析工具注册脚本 ===');
console.log('由于数据库连接问题，我们将生成可以直接执行的SQL语句\n');

// 显示需要执行的SQL语句
console.log('请在数据库管理工具中按顺序执行以下SQL语句：\n');

console.log('-- 1. 插入工具记录');
console.log('INSERT INTO Tools (`key`, name, description, category)');
console.log("VALUES ('biddoc-tool', '招标文件剖析', '深度分析招标文件内容，提取关键条款并进行风险评估。', '项目策划');\n");

console.log('-- 2. 查询插入的工具ID（记下返回的ID值）');
console.log("SELECT id FROM Tools WHERE `key` = 'biddoc-tool';\n");

console.log('-- 3. 查询项目管理专业的ID（记下返回的ID值）');
console.log("SELECT id FROM Professions WHERE name = '项目管理';\n");

console.log('-- 4. 插入权限记录（请将查询到的ID值替换到下面语句中）');
console.log('-- 示例：如果工具ID是5，专业ID是1，则执行：');
console.log('-- INSERT INTO ToolPermissions (profession_id, tool_id) VALUES (1, 5);');
console.log('INSERT INTO ToolPermissions (profession_id, tool_id) VALUES (PROFESSION_ID, TOOL_ID);\n');

console.log('=== 手动执行步骤 ===');
console.log('1. 使用数据库管理工具（如DBeaver、Navicat或mysql命令行）连接到数据库');
console.log('2. 按顺序执行上述SQL语句');
console.log('3. 完成后重启后端服务以使更改生效\n');

console.log('=== 故障排除建议 ===');
console.log('如果仍然无法连接数据库，请检查：');
console.log('- 网络连接是否正常');
console.log('- 数据库服务器地址和端口是否正确');
console.log('- 用户名和密码是否正确');
console.log('- 防火墙是否阻止了数据库连接');