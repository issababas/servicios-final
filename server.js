// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { connectDB } = require('./src/config/db');
const errorHandler = require('./src/middlewares/error.middleware');

const userRoutes = require('./src/routes/user.routes');
const zoneRoutes = require('./src/routes/zone.routes');
const deviceRoutes = require('./src/routes/device.routes');
const sensorRoutes = require('./src/routes/sensor.routes');
const readingRoutes = require('./src/routes/reading.routes');

const app = express();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/users', userRoutes);
app.use('/api/zones', zoneRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/sensors', sensorRoutes);
app.use('/api/readings', readingRoutes);

// Swagger Documentation
const swaggerUi = require('swagger-ui-express');
const swaggerSpecs = require('./src/config/swagger');
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

app.get('/', (req, res) => res.json({ status: 'ok', message: 'SmartCity API' }));

// error handler last
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
