const mongoose= require("mongoose");

async function dbconnection() {
    await mongoose.connect(process.env.MONGOOSE_KEY);
    console.log("connection with DB");
}

module.exports = dbconnection