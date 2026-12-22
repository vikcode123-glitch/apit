import { Router } from "express";

import {
  authenticate
} from "../middleware/auth.middleware.js";

import {
  authorize
} from "../middleware/role.middleware.js";

import {
  validate
} from "../middleware/validate.middleware.js";

import { ROLES } from "../constants/roles.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

import {
  getPagination,
  paginationMeta
} from "../utils/pagination.js";

const router = Router();

router.get(
  "/protected",
  authenticate,
  (req, res) => {
    res.json(
      new ApiResponse(
        200,
        req.user,
        "Authentication successful"
      )
    );
  }
);

router.get(
  "/admin",
  authenticate,
  authorize(ROLES.ADMIN),
  (req, res) => {
    res.json(
      new ApiResponse(
        200,
        null,
        "Admin access granted"
      )
    );
  }
);

router.get("/error", (req, res, next) => {
  next(
    new ApiError(400, "Testing global error handler")
  );
});

router.get("/pagination", (req, res) => {
  const { page, limit, skip } =
    getPagination(req.query);

  res.json(
    new ApiResponse(200, {
      skip,
      pagination: paginationMeta(
        47,
        page,
        limit
      )
    })
  );
});

router.post(
  "/validate",
  validate((req) => {
    if (
      typeof req.body?.name !== "string" ||
      !req.body.name.trim()
    ) {
      return [{
        field: "name",
        message: "Name is required"
      }];
    }

    return [];
  }),
  (req, res) => {
    res.json(
      new ApiResponse(
        200,
        req.body,
        "Validation successful"
      )
    );
  }
);

export default router;