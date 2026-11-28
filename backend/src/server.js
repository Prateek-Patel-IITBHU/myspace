import express from "express"
import dotenv from "dotenv"
import authRoutes from "./routes/auth.route.js"
import messageRoutes from "./routes/message.route.js"
import path from "path"
import { connectDB } from "./lib/db.js"
dotenv.config()
const __dirname = path.resolve()
const app = express()
app.use(express.json())//toread req.body
// console.log(typeof process.env.PORT) // string
app.use("/api/auth", authRoutes)
app.use("/api/message", messageRoutes)
const PORT = process.env.PORT || 3000;
if(process.env.NODE_ENV === "production"){
    app.use(express.static(path.join(__dirname, "../frontend/dist")))
    app.get("*", (req, res)=>{
        res.sendFile(path.join(__dirname, "../frontend/dist/index.html"))
    })
}
app.listen(PORT, ()=>{
    console.log("Server running on port 3000")
    connectDB()
})