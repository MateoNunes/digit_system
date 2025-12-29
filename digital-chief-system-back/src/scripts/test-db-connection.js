const { sequelize } = require('../models');

const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log('数据库连接成功！');
        console.log('数据库配置信息:');
        console.log('- Host:', sequelize.config.host);
        console.log('- Database:', sequelize.config.database);
        console.log('- Username:', sequelize.config.username);
        console.log('- Port:', sequelize.config.port || 3306);
        process.exit(0);
    } catch (error) {
        console.error('数据库连接失败:', error.message);
        console.log('请检查以下几点:');
        console.log('1. 确保网络连接正常');
        console.log('2. 确认数据库服务器地址和端口正确');
        console.log('3. 确认用户名和密码正确');
        console.log('4. 确认防火墙没有阻止数据库连接');
        process.exit(1);
    }
};

testConnection();