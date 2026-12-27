import { Router } from "express";

import { register, login, logout } from "./auth.controller";
import { getCurrentUser } from "./user.controller";

import { validate } from "../../common/middleware/validate";
import { authenticate } from "../../common/middleware/authenticate";

import { registerSchema, loginSchema } from "./auth.schema";

const router = Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);
router.post("/logout", authenticate,logout);

router.get("/me", authenticate, getCurrentUser);

export default router;