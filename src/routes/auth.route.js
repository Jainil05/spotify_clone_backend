const express = require("express");
const controller = require("../controllers/auth.controller")
const route = express();

route.post('/registration',controller.registration);
route.post('/login',controller.login);
route.post('/logout',controller.logout);

module.exports = route    
