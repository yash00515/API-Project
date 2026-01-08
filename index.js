const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 4000;
require("./config/db");

app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: true }));

app.use("/", require("./routes/auth.routes"));
const homeRoutes = require("./routes/home.routes");
app.use(homeRoutes);


app.listen(4000, () => {
  console.log("Server running on port 4000"); 
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));

});