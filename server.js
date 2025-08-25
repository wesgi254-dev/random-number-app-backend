import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

// API endpoint
app.get("/api/number", (req, res) => {
  const randomNumber = Math.floor(Math.random() * 100);
  res.json({ number: randomNumber });
});

// Run server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
