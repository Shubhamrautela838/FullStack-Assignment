const express = require("express");


const cors = require("cors");
const tournamentRoutes = require("./routes/tournamentRoutes");

const app = express();
app.use(cors());

app.use(express.json());
app.use("/api/tournament", tournamentRoutes);
module.exports= app;