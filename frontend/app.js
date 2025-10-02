const express = require("express");
const app = express();
const axios = require("axios");
const qs = require("qs");

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send(`
    <form method="POST" action="/submit">
      <input name="name" placeholder="Enter your name" required />
      <button type="submit">Submit</button>
    </form>
  `);
});

app.post("/submit", async (req, res) => {
  try {
    const response = await axios.post(
      "http://127.0.0.1:5000/api/submit",
      qs.stringify(req.body),
      {
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
      }
    );
    res.send(`Flask response: ${response.data}`);
  } catch (error) {
    res.status(500).send("Error communicating with Flask backend");
  }
});

app.listen(3000, () => console.log("Frontend on port 3000"));
