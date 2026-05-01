const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("The Chase DB Connected"))
  .catch(err => console.log(err));

// Simple Route to check if it's alive
app.get('/', (req, res) => {
  res.send("THE CHASE FITHUB API IS LIVE");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Chasing on port ${PORT}`));
