const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db"); // Adjust path if needed

const app = express();

dotenv.config();

connectDB();

app.use(express.json());
app.use(cors());

app.get('/',(req,res)=>{
    res.send('Server is running')
});

app.use("/api/auth", require("./router/authRoute"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});