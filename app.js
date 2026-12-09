const express = require('express');
const cors = require('cors');

const app = express();

const authRouter = require('./routes/auth.routes');
const taskRoutes = require('./routes/task.routes');
const errorHandler = require('./middleware/error.middleware');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

app.use(cors());
app.use(express.json());

app.get('/', (req,res) => {
    
    res.status(200).json({
        message:'Task Manager API is running!'
    });
});

app.use('/auth', authRouter);
app.use('/tasks', taskRoutes);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(errorHandler);

module.exports = app;