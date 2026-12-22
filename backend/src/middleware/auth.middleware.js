import { verifyToken } from "../utils/jwt.js";
import { ApiError } from "../utils/ApiError.js";
import { ROLES } from "../constants/roles.js";

export function authenticate(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return next(
      new ApiError(401, "Authentication required")
    );
  }

  const parts = authorization.trim().split(/\s+/);

  if (
    parts.length !== 2 ||
    parts[0].toLowerCase() !== "bearer"
  ) {
    return next(
      new ApiError(401, "Invalid authorization format")
    );
  }

  const token = parts[1];

  try {
    const decoded = verifyToken(token);

    if (
      typeof decoded !== "object" ||
      !decoded.sub ||
      !Object.values(ROLES).includes(decoded.role)
    ) {
      throw new ApiError(401, "Invalid token payload");
    }

    req.user = {
      id: decoded.sub,
      role: decoded.role
    };

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return next(
        new ApiError(401, "Session expired")
      );
    }

    return next(
      new ApiError(401, "Invalid authentication token")
    );
  }
}