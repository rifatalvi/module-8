import { Router, type Request, type Response } from "express";
import { pool } from "../../db";
import { userController } from "./user.controller";
import auth from "../../middleware/auth";

const router = Router();
router.post("/", userController.createUser);
router.get("/",auth,userController.getUsers);
router.get("/:id",  userController.singleUser);
router.put("/:id", userController.updateUser );
router.delete("/api/v1/users/:id", userController.deleteUser);


export const userRoute = router;