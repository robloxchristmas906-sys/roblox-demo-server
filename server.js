const express = require("express");
const app = express();

app.use(express.json());
app.use(express.static("."));

app.post("/api/username", async (req, res) => {
  const username = String(req.body.username || "").slice(0, 40);

  if (!username) {
    return res.status(400).json({ error: "Username required" });
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: process.env.CHAT_ID,
          text: `Новый никнейм: ${username}`
        })
      }
    );

    if (!response.ok) throw new Error("Telegram error");

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Не удалось отправить никнейм" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT
