const axios = require('axios');

exports.handleChat = async (req, res) => {
  const userMessage = req.body.message;

  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/chat-bison-001:generateMessage?key=${process.env.GEMINI_API_KEY}`,
      {
        prompt: {
          messages: [{ author: "user", content: userMessage }]
        }
      }
    );

    const botReply = response.data.candidates[0].content;
    res.json({ reply: botReply });

  } catch (err) {
    console.error('Gemini error:', err.response?.data || err.message);
    res.status(500).json({ reply: "Error from Gemini API" });
  }
};
