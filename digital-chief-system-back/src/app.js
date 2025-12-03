const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const authRoutes = require('./routes/authRoutes');
const toolRoutes = require('./routes/toolRoutes');
const userRoutes = require('./routes/userRoutes');
const professionRoutes = require('./routes/professionRoutes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tools', toolRoutes);
app.use('/api/users', userRoutes);
app.use('/api/professions', professionRoutes);

// Health check
app.get('/', (req, res) => {
    res.send('Digital Chief System Backend is running.');
});

// Start server
const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('Database connected.');
        // await sequelize.sync(); // Use seed script to sync
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

startServer();
