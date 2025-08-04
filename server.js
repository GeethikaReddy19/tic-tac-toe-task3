// server.js
"use strict";

const express = require("express");
const path = require("path");

const app = express();
const DEFAULT_PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

const publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));

app.get("*", (req, res) =>
  res.sendFile(path.join(publicDir, "index.html"), err => {
    if (err) {
      console.error("Fallback index.html error:", err);
      res.sendStatus(500);
    }
  })
);

let port = DEFAULT_PORT;
const MAX_PORT = port + 10;

function attemptListen(p) {
  const server = app.listen(p, () => {
    console.log(`✅ Server running at http://localhost:${p}`);
  });

  server.on("error", err => {
    if (err.code === "EADDRINUSE") {
      console.warn(`⚠️ Port ${p} is in use, trying ${p + 1}...`);
      if (p + 1 <= MAX_PORT) {
        attemptListen(p + 1);
      } else {
        console.error(`❌ All ports in range ${port}-${MAX_PORT} are busy.`);
        process.exit(1);
      }
    } else {
      console.error("Unexpected error starting server:", err);
      process.exit(1);
    }
  });
}

attemptListen(port);

