const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

const projectRoutes = require('./routes/projects');
app.use('/api/projects', projectRoutes);

app.listen(5000, () => console.log('Server running on port 5000'));
