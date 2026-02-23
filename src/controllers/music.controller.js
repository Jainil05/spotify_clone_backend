const musicmodel = require("../model/music.model");
const album = require("../model/album.model");
const jwt = require("jsonwebtoken");
const uploadfile = require("../services/storage.services");

async function music(req, res) {
  try {
    const { title } = req.body;
    const file = req.file;

    const result = await uploadfile(file.buffer.toString("base64"));
    const music = await musicmodel.create({
      url: result.url,
      title,
      artist: req.decode.id,
    });

    return res.status(200).json({
      message: "Music upload",
      music: music.url,
      title: music.title,
      artist: music.artist,
    });
  } catch (error) {
    return res.status(401).json({
      message: "unaurthorized access",
    });
  }
}

async function album_create(req, res) {
  try {
    const { title, music } = req.body;
    const newAlbum = await album.create({
      title,
      artist: req.decode.id,
      music: music,
    });
    return res.status(200).json({
      message: "Album created",
      album: newAlbum,
    });
  } catch (e) {
    console.log(e);
    return res.status(500).json({
      message: "error",
    });
  }
}

async function viewmusic(req,res){
  const token = req.cookies.token;
  try {
    if(!token){
      res.status(401).json({
        "meassage":"unauthorized access"
      })
    }
    const musics = await musicmodel.find().limit(2).populate("artist");
    return res.status(200).json({
      music: musics,
    });
  } catch (error) {
    console.log(error);
  }
}

async function viewalbum(req,res){
  const token = req.cookies.token;
  try {
    if(!token){
      res.status(401).json({
        "meassage":"unauthorized access"
      })
    }
    // const albums = await album.find().populate('music');
    const albums = await album.find().select('title artist').populate('artist',"username email");

     return res.status(200).json({
      "message":"album fetch successfully",
      albums
    })
  }
  catch(e){
      console.log(e);
      res.status(401).json({
        "meassage":"unauthorized access"
      })
  }
}

module.exports = { music, album_create,viewmusic,viewalbum };
