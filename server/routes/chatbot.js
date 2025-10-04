const express = require('express');
const router = express.Router();
const { handleChat } = require('../services/geminiService');

router.post('/chatbot', handleChat);

module.exports = router;
