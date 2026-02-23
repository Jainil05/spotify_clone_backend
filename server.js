require("dotenv").config();
const app = require("./src/app");
const db = require("./src/DB/db");

db();

app.listen(8080,()=>{
    console.log(
        "Connect with server"
    );
});

