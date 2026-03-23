import { Router } from "express";
import { Create, Login } from "../controllers/user.controller";

const router = Router();

router.post("/signup", Create);
router.post("/signin", Login);

export default router;
