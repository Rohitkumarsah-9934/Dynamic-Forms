import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import formRoutes from "./routes/form.route.js";
import responseRoutes from "./routes/response.route.js";


dotenv.config();
connectDB();

const app = express();
app.use(cors({
   
    origin :  process.env.FRONTEND_URL,
    withCredentials : true,
}))
app.use(express.json());

app.use("/api", formRoutes);
app.use("/responses", responseRoutes);
app.listen(8080, () =>
  
  console.log("Server running on http://localhost:8080")
);
