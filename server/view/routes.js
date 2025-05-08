import express from "express";
import { getallUser } from "../controller/userController.js";
import { postData, updateUser, deleteUser, getUser } from "../controller/userController.js";
const router = express.Router();

router.get("/getAll", getallUser);
router.post("/post", postData);
router.put("/putUser/:id", updateUser);
router.delete("/deleteUser/:id", deleteUser);
router.get("/findAndCountAll", getUser)

export default router;