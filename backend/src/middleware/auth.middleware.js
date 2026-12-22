import mongoose from "mongoose";

import { verifyToken } from "../utils/jwt.js";
import { ApiError } from "../utils/ApiError.js";
import { User } from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const authenticate = asyncHandler(
  async (req, res, next) => {
    const authorization =
      req.headers.authorization;

    if (!authorization) {
      throw new ApiError(
        401,
        "Authentication required"
      );
    }

    const parts = authorization.trim().split(/\s+/);

    if (
      parts.length !== 2 ||
      parts[0].toLowerCase() !== "bearer"
    ) {
      throw new ApiError(
        401,
        "Invalid authorization format"
      );
    }

    let decoded;

    try {
      decoded = verifyToken(parts[1]);
    } catch (error) {
      throw new ApiError(
        401,
        error.name === "TokenExpiredError"
          ? "Session expired"
          : "Invalid authentication token"
      );
    }

    if (
      typeof decoded !== "object" ||
      typeof decoded.sub !== "string" ||
      !mongoose.isValidObjectId(decoded.sub)
    ) {
      throw new ApiError(
        401,
        "Invalid token payload"
      );
    }

    const user = await User.findById(decoded.sub)
      .select("role isActive");

    if (!user || !user.isActive) {
      throw new ApiError(
        401,
        "Account unavailable"
      );
    }

    req.user = {
      id: String(user._id),
      role: user.role
    };

    next();
  }
);