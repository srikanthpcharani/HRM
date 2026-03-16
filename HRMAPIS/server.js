const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
require("dotenv").config();

const routes = require("./routes/index");
const { errorhandler,asynchandler} = require("./middleware/errorhandler");

const app = express();


app.use(helmet()); //security purpose
const origins = process.env.ALLOWED_ORIGINS ? process.env.ALLOWED_ORIGINS.split(',') : "*";
app.use(cors({ origin: origins, credentials: true }));
app.use(express.json()); // parse the body
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));




app.use("/api", routes);


app.use(errorhandler);


const io = require("socket.io")(3000)

io.on("connection",(socket)=>{
   console.log("User connected")

    socket.on("message",(msg)=>{
       console.log(msg)
     //   socket.emit("reply","Message received")
    //})
    })
})

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n HRM Portal API running on port ${PORT}`);
});
module.exports = app;