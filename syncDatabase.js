const sequelize = require('./config/database');
const index = require('./models/index');

const syncDatabase = async () => {
    try {
        await sequelize.sync();
        console.log("database Sync successfully!");
    } catch (error) {
        console.log(error.message);
    }
};

syncDatabase();
