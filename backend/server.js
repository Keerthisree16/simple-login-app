const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const app = express();

//Middleware
app.use(cors());
app.use(express.json());

//Routes
app.use("/api", authRoutes);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Running at http://localhost:${PORT}`);
});