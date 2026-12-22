import { Router } from "express";

import {
  register,
  login,
  me
} from "../controllers/auth.controller.js";

import {
  validateRegister,
  validateLogin
} from "../validators/auth.validator.js";

import {
  validate
} from "../middleware/validate.middleware.js";

import {
  authenticate
} from "../middleware/auth.middleware.js";

const router = Router();

router.post(
  "/register",
  validate(validateRegister),
  register
);

router.post(
  "/login",
  validate(validateLogin),
  login
);

router.get(
  "/me",
  authenticate,
  me
);

export default router;