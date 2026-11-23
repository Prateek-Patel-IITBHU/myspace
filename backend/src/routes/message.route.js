import express from "express";
const router = express.Router();
router.get("/welcome", (req, res)=>{
    res.send("Welcome to the message page")
})
export default router