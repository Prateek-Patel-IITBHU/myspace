import express from "express";
const router = express.Router();
import {signup, login, logout } from "../controllers/auth.controller.js"
router.post("/signup",signup )
router.get("/login", login)
router.get("/logout", logout)
router.get("/databse", (req, res)=>{
    res.send("databse endpoint");
})
export default router;