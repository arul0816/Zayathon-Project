import fetch from "node-fetch";

// TEMP TEST ROUTE
app.get("/api/test-research", async (req, res) => {
  try {
    const response = await fetch("http://localhost:8000/test");
    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Python call failed:", error);
    res.status(500).json({ error: "Python service not reachable" });
  }
});

const express = require('express');
const app = express();
app.listen(3000, () => console.log('Server on 3000'));
