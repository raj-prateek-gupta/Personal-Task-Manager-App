
const sequelize = require('../config/database');
const { User, Task } = require('../models');

const practiceCRUD = async () => {
  try {
    await sequelize.authenticate();

    // CREATE USER
    const user = await User.create({
      username: 'testuser',
      email: 'testuser@gmail.com',
      password: 'hashed_password_here'
    });

    console.log('Created User:', user.id);

    // READ ALL USERS
    const users = await User.findAll();
    console.log('All Users:', users);

    // READ USER BY ID
    const foundUser = await User.findByPk(user.id);
    console.log('Found User:', foundUser);

    // UPDATE USER
    await User.update(
      { username: 'updateduser' },
      { where: { id: user.id } }
    );

    // CREATE TASK
    const task = await Task.create({
      title: 'Practice Sequelize CRUD',
      description: 'Complete all CRUD operations',
      priority: 'high',
      dueDate: '2026-12-10',
      status: 'pending',
      userId: user.id
    });

    console.log('Created Task:', task.id);

    // READ ALL TASKS
    const tasks = await Task.findAll();
    console.log('All Tasks:', tasks);

    // READ TASK BY ID
    const foundTask = await Task.findByPk(task.id);
    console.log('Found Task:', foundTask);

    // UPDATE TASK
    await Task.update(
      { status: 'completed' },
      { where: { id: task.id } }
    );

    // DELETE TASK
    await Task.destroy({
      where: { id: task.id }
    });

    // DELETE USER
    await User.destroy({
      where: { id: user.id }
    });

    console.log('All CRUD operations completed!');

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await sequelize.close();
  }
};

practiceCRUD();
