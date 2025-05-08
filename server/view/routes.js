import express from "express";
import { getallUser } from "../controller/userController.js";
import { postData } from "../controller/userController.js";
const router = express.Router();

router.get("/getAll", getallUser);
router.get("/post", postData);

export default router;