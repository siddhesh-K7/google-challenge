const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const chatRoutes = require('./routes/chat');

const app = express();
// Google Cloud Run requires the server to listen on the port defined by the PORT env variable, defaulting to 8080.
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/chat', chatRoutes);

// Serve the static frontend files
const buildPath = path.join(__dirname, '../frontend/dist');
app.use(express.static(buildPath));

// Catch-all to route to React App
app.use((req, res) => {
  res.sendFile(path.join(buildPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
