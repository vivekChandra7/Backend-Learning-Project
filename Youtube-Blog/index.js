const path = require('path');
const express = require('express');
const app = express();
const port = 8000;
const mongoose = require("mongoose");
const useRouter = require("./routes/user");




// ✅ MONGOOSE CONNECTION
mongoose.connect("mongodb+srv://Vivek07:thalavivek@project-1.ludyxbe.mongodb.net/youtube-blog")
.then((e) => console.log("MongoDb Connected to vivek's cluster"));  
 

app.set('view engine', 'ejs');
app.set("views" ,path.resolve("./views"));


app.use(express.urlencoded({ extended: false }));




app.get("/", (req, res) => {
    res.render("home");
});


app.use("/user", useRouter);

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
