'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('Task', {
            id: {
                type: Sequelize.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            title: {
                type: Sequelize.DataTypes.STRING,
                allowNull: false,
            },
            description: {
                type: Sequelize.DataTypes.TEXT,
            },
            priority: {
                type: Sequelize.DataTypes.ENUM('low', 'medium', 'high'),
                allowNull: false,
            },
            dueDate: {
                type: Sequelize.DataTypes.DATE,
                allowNull: false,
            },
            status: {
                type: Sequelize.DataTypes.ENUM('pending', 'completed'),
                allowNull: false,
            },
            userId: {
                type: Sequelize.DataTypes.INTEGER,
                references: {
                    model: 'User',
                    key: 'id',
                },
            },
            createdAt: {
                type: Sequelize.DataTypes.DATE,
                allowNull: false,
            },
            updatedAt: {
                type: Sequelize.DataTypes.DATE,
                allowNull: false,
            },
        });
    },

    async down(queryInterface) {
        await queryInterface.dropTable('Task');
    },
};
