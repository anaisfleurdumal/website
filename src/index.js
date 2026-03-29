const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();

const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;
const PORT = process.env.PORT || 3000;

// Helper: get real IP safely
function getClientIP(req) {
  return (
    req.headers["x-forwarded-for"]?.split(",")[0] ||
    req.socket.remoteAddress ||
    "Unknown"
  );
}

app.get("/", async (req, res) => {
  const ip = getClientIP(req);

  console.log("Visitor IP:", ip);

  // Send to Telegram
  if (BOT_TOKEN && CHAT_ID) {
    try {
      await axios.get(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          params: {
            chat_id: CHAT_ID,
            text: `📡 New visitor IP: ${ip}`
          }
        }
      );
    } catch (err) {
      console.error("Telegram error:", err.message);
    }
  }

  res.send("OK");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
