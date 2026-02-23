const usermodel = require('../model/user.model')
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

async function registration(req, res) {
    try {
        const { username, email, password, role = "user" } = req.body;
        const alreayregister = await usermodel.findOne({
            $or: [
                {
                    username
                },
                {
                    email
                }
            ]
        })
        if (alreayregister) {
            res.status(409).json({
                meassage: "user alreayregister",
            })
        }
        const hash = await bcrypt.hash(password, 10);

        const user = await usermodel.create({
            username,
            email,
            password: hash,
            role
        })
        const token = jwt.sign({
            id: user._id,
            role: user.role
        }, process.env.JWT_TOKEN);

        res.cookie("token", token);

        res.status(201).json({
            "meassge": "data addd",
            user
        })
    }
    catch (e) {
        console.log(e);
    }
}

async function login(req, res) {
    const { username, email, password } = req.body
    try{
    const user = await usermodel.findOne({
        $or: [
            { username },
            { email }
        ]
    })
    if (!user) {
        res.status(401).json({
            message: "details are invalid"
        })
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        res.status(401).json({
            message: "password is invalid"
        })
    }
    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_TOKEN);

    res.cookie("token", token);
    res.status(200).json({
        "message": "loginn",
        user,
    })
    }
    catch(e){
        console.log(e);
    }
}

async function logout(req,res){
    res.clearCookie();
    return res.status(200).json({
        "message" : "Logout done"
    })
}
module.exports = { registration, login , logout }