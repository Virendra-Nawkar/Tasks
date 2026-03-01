const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

const BACKEND_URL = "http://localhost:5000/api";

app.get("/", async (req, res) => {
  try {
    const response = await axios.get(BACKEND_URL);
    res.send(`
      <h1>Express Frontend 🚀</h1>
      <h2>${response.data.message}</h2>
    `);
  } catch (error) {
    res.send("Error connecting to backend");
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Frontend running on port ${PORT}`);
});
