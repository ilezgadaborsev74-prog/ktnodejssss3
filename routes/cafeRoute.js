import { Router } from "express";
import cafeControllers from "../controllers/cafeControllers.js";

const router = Router();

router.post("/createproduct", cafeControllers.createCafe);
router.get("/getall", cafeControllers.getAll);
router.get("/getcafe/:id", cafeControllers.getCafeById);
router.patch("/updatecafe/:id", cafeControllers.updateCafe);
router.delete("/deletecafe/:id", cafeControllers.deleteCafe);

export default router;
