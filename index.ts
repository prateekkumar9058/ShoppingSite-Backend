import express from "express";
const app = express();
const port = 3000;

const { initializeDatabase } = require("./db/db.connect");

initializeDatabase();

app.get("/", (req, res) => {
  res.send("Hello CodeSandbox!");
});

app.listen(port, () => {
  console.log(`Sandbox listening on port ${port}`);
});
