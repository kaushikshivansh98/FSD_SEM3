const express = require('express');
const connectDB = require('./config/db');

const app = express();
app.use(express.json());
app.use('/students', require('./routes/students'));

const PORT = process.env.PORT || 5000;
connectDB().then(() =>
  app.listen(PORT, () => console.log(`API running on port ${PORT}`))
);
