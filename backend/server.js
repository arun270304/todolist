
import dotenv from "dotenv";
dotenv.config();
import cors from "cors"
import express, { json } from "express";
import connectdb from "./config/db.js";
import todorouter from "./Routers/Todoroute.js"

const app=express();
app.use(express.json());
app.use(cors());
app.use("/api",todorouter);
 connectdb();

app.listen(process.env.PORT,()=>{
    console.log(`server is connect to the port no:${process.env.PORT}`); 
   
})
