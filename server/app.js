require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({ origin: '*' })); // Allow all origins (for dev)
app.use(express.json());

const chatbotRoutes = require('./routes/chatbot');
app.use('/api', chatbotRoutes);

app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
});
