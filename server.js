const express = require("express");
const path = require("path");
const app = express();

// Port dynamique (Render le choisit)
const PORT = process.env.PORT || 3000;

let currentSong = "";

app.use(express.json());
app.use(express.static(__dirname)); // Sert les fichiers statiques (HTML, CSS, MP3)

app.post("/update", (req, res) => {
  currentSong = req.body.song || "";
  res.sendStatus(200);
});

app.get("/song", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  setInterval(() => {
    res.write(`data: ${currentSong}\n\n`);
  }, 1000);
});

app.get("/musiques/:filename", (req, res) => {
  res.sendFile(path.join(__dirname, "musiques", req.params.filename));
});

app.listen(PORT, () => console.log(`🚀 RZ Screen online on port ${PORT}`));

