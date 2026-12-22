import * as authService from
  "../services/auth.service.js";

import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const register = asyncHandler(
  async (req, res) => {
    const user = await authService.registerUser(
      req.body
    );

    res.status(201).json(
      new ApiResponse(
        201,
        user,
        "Account created successfully"
      )
    );
  }
);

export const login = asyncHandler(
  async (req, res) => {
    const data = await authService.loginUser(
      req.body
    );

    res.status(200).json(
      new ApiResponse(
        200,
        data,
        "Login successful"
      )
    );
  }
);

export const me = asyncHandler(
  async (req, res) => {
    const user = await authService.getCurrentUser(
      req.user.id
    );

    res.status(200).json(
      new ApiResponse(
        200,
        user,
        "User profile fetched"
      )
    );
  }
);