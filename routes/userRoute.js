import { Router } from "express";
import authController from "../controllers/authController.js";
// import auth from "../middleware/auth.js";

const router = Router();

router.post("/register", authController.register);
router.post("/login", authController.login);

router.get("/profile", authController.getMe);
router.patch("/profile",  authController.updateProfile);

export default router;
