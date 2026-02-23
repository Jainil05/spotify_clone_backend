const express = require("express");
const musiccontroller = require("../controllers/music.controller");
const route = express();
const multer = require("multer");
const authmiddlewares = require("../middlewares/auth.middlewares")

const upload= multer({Storage : multer.memoryStorage()});

route.post("/createmusic",authmiddlewares.authartist, upload.single("music"), musiccontroller.music);
route.post("/createalbum", authmiddlewares.authartist,musiccontroller.album_create);

route.get("/",authmiddlewares.athuser,musiccontroller.viewmusic)
route.get("/album",authmiddlewares.athuser,musiccontroller.viewalbum)
module.exports = route
