import express from "express";
import { getallUser } from "../controller/userController.js";
const router = express.Router();

router.get("/getAll", getallUser)

export default router;