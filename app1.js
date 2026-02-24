const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const path = require("path");

const app = express();
const PORT = 3000;

const MONGO_URL = "mongodb://127.0.0.1:27017/preloved";

mongoose.connect(MONGO_URL)
.then(()=> console.log("MongoDB connected"))
.catch(err=> console.log(err));

app.set("view engine","ejs");
app.set("views", path.join(__dirname,"views"));

app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.use(express.static("public"));



/* ROUTES */
app.use("/preloved", require("./routes/userRoutes"));
app.use("/preloved/admin", require("./routes/adminRoutes"));


app.listen(PORT, ()=>{
  console.log(`Server running on http://localhost:${PORT}`);
});
