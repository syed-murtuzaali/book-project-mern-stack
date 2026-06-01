import express from "express";
import "dotenv/config";
import connection from "./config/db.js";
import router from "./router/router.js";
import cors from "cors";
let app = express();
let PORT = process.env.PORT || 5000;
connection();

// middleware
app.use(express.json());
app.use(cors({
  origin: ['https://your-vercel-app.vercel.app', 'http://localhost:5174'],
  credentials: true
}));

app.use("/api/book", router)
app.listen(PORT, console.log(`http://localhost:${PORT}`));
