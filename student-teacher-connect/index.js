const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection (replace with your connection string)
mongoose.connect('mongodb://localhost:27017/stu-teach', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Routes
const assignmentsRouter = require('./routes/assignments');
app.use('/api/assignments', assignmentsRouter);

app.get('/', (req, res) => {
  res.send('Student-Teacher Connect Backend');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});