const sequelize = require('../config/database');
const bcrypt = require('bcrypt');
const { User, Task } = require('../models');

const createTestData = async () => {
    try {
        await sequelize.authenticate();

        // Create a user
        const hashedPassword = await bcrypt.hash('123456', 10);

        const user = await User.create({
            username: 'Prateek',
            email: 'prateek@gmail.com',
            password: hashedPassword
        });

        // Create tasks associated with this user
        await Task.create({
            title: 'Learn Sequelize',
            description: 'Understand Sequelize associations',
            priority: 'high',
            dueDate: '2026-12-10',
            status: 'pending',
            userId: user.id
        });

        await Task.create({
            title: 'Build Task Manager API',
            description: 'Implement CRUD operations',
            priority: 'medium',
            dueDate: '2026-12-15',
            status: 'pending',
            userId: user.id
        });

        console.log('Test records created successfully!');

    } catch (error) {
        console.error(error.message);
    } finally {
        await sequelize.close();
    }
};

createTestData();