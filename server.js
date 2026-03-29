const express = require("express");
const axios = require("axios");

const app = express();

// 🔑 Replace with your values
const BOT_TOKEN = "8708163061:AAGcJTR1sJ2akFRmSLKsNmjYR1B7EvV7O5o";
const CHAT_ID = "8628347784";

app.get("/", async (req, res) => {
  // Get visitor IP
  const ip =
    req.headers["x-forwarded-for"]?.split(",")[0] ||
    req.socket.remoteAddress;

  console.log("Visitor IP:", ip);

  // Send to Telegram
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
    console.error("Error sending to Telegram:", err.message);
  }

  res.send("OK");
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
