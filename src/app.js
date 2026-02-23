const express = require("express");
const cookieParser = require('cookie-parser');
const authroute = require("./routes/auth.route");
const musicroute = require("./routes/music.route")
const app = express();

app.use(express.json());
app.use(cookieParser());
app.use("/api/auth",authroute);

// music routes api
app.use("/api/music",musicroute);
app.use("/api/album",musicroute);
app.use("/api/viewmusic",musicroute);
app.use("/api/viewalbum",musicroute);

module.exports = app;

