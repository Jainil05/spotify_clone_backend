const jwt = require("jsonwebtoken");

async function authartist(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      message: "unauthorized access",
    });
  }
  try {
    const decode = jwt.verify(token, process.env.JWT_TOKEN);
    if (decode.role !== "artist") {
      return res.status(403).json({  
        message: "you do not have permission",
      });
    }
    req.decode = decode;
    next();
  } catch (e) {
    console.log(e);
    return res.status(401).json({
      message: "unauthorized access",
    }); 
  }
}
async function athuser(req,res,next){
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({
      message: "unauthorized access",
    });
  }
  try {
    const decode = jwt.verify(token, process.env.JWT_TOKEN);
    if (decode.role !== "artist" && decode.role !== "user") {
      return res.status(403).json({  
        message: "you do not have permission",
      });
    }
    req.decode = decode;
    next();
  } catch (e) {
    console.log(e);
    return res.status(401).json({
      message: "unauthorized access",
    }); 
  }
}

module.exports = { authartist ,athuser};
